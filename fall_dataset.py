#!/usr/bin/env python3
"""Build fall / non-fall clip datasets from the fixed single event camera (ev_mono), one per accumulation window.

  python fall_dataset.py recordings/evhosp_* --windows 5,10,20,33 --val-seeds 61,62 --test-seeds 57,58 --delete-after

One sample = a short clip of one person seen by the fixed camera:
  x      uint8 [2, T, S, S]   ON/OFF event counts in a square crop around the person, at T time steps (default T=16 steps
                              every 4 label frames = 2.1 s at 30 Hz); each step holds the events of the W ms before it
  y      0 / 1                1 = the clip contains the start of a fall, 0 = another action
  action the person's action at the clip centre (falling, bending, picking_up, sitting_down, getting_up, walking, ...)
Positives start shortly before each fall (plus --pos-jitter time-shifted copies, used in training only). Negatives are
clips of similar-looking actions (bending, picking up, sitting down, getting up, turning, drinking, waving) plus some
walking and standing, from any person except patients in bed, never overlapping a fall of the same person.
The crop is the union of the person's boxes over the clip, made square, so the movement stays inside it.
The same clips (same people, same times, same crops) are cut for every window, so windows compare fairly.

Works one recording at a time, to keep disk use low:
  1. cut the clips of the recording for all windows -> <out>/parts/<W>ms/<recording>.npz  (+ parts/info/<recording>.json)
  2. with --delete-after, delete the recording folder (only once all its parts are written)
  3. at the end, merge ALL parts in <out>/parts into <out>/<W>ms/{train,val,test}.npz, split by seed.
A recording that already has its parts is skipped, so the command can be re-run after a stop, and the splits can be
changed later without the recordings:  python fall_dataset.py --merge-only --val-seeds ... --test-seeds ...
"""
import argparse, glob, json, os, shutil, sys, zlib
import numpy as np
import cv2

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from evtools import load_meta, load_frames, load_events, accumulate  # noqa: E402

CONFUSERS = {'bending', 'picking_up', 'sitting_down', 'getting_up', 'turning_around', 'drinking', 'waving'}
EASY = {'walking', 'standing', 'talking', 'checking_patient'}
META = ('y', 'action', 'role', 'light', 'seed', 'session', 'person', 't0', 'fall_id', 'event', 'shift')

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('recordings', nargs='*'); ap.add_argument('--out', default='fall_datasets')
ap.add_argument('--windows', default='5,10,20,33'); ap.add_argument('--camera', default='ev_mono')
ap.add_argument('--steps', type=int, default=16, help='time steps per clip'); ap.add_argument('--stride', type=int, default=4, help='label frames between steps')
ap.add_argument('--size', type=int, default=64, help='crop size in pixels (square)')
ap.add_argument('--pre', type=float, default=0.5, help='seconds of the clip before the action starts')
ap.add_argument('--min-px', type=int, default=1500, help='person must have this many visible pixels (at 1280x720; about 40 x 40) ...')
ap.add_argument('--min-visible', type=float, default=0.6, help='... in at least this share of the clip steps')
ap.add_argument('--pos-jitter', type=int, default=3, help='extra time-shifted copies of each fall (kept in the training split only)')
ap.add_argument('--easy-ratio', type=float, default=1.0, help='walking/standing clips per confuser clip')
ap.add_argument('--val-seeds', default='8'); ap.add_argument('--test-seeds', default='9,10'); ap.add_argument('--seed', type=int, default=0)
ap.add_argument('--delete-after', action='store_true', help='delete each recording folder once its clips are saved (frees disk; cannot be undone)')
ap.add_argument('--merge-only', action='store_true', help='do not read recordings; only merge the parts already in <out>/parts')
a = ap.parse_args(); S = a.size
val = {int(s) for s in a.val_seeds.split(',') if s}; test = {int(s) for s in a.test_seeds.split(',') if s}
windows = [float(w) for w in a.windows.split(',')]
tag = lambda w: ('%g' % w).replace('.', 'p') + 'ms'
split_of = lambda seed: 'test' if seed in test else 'val' if seed in val else 'train'
PARTS = os.path.join(a.out, 'parts'); INFO = os.path.join(PARTS, 'info')


def crop(cnt, box, W, H):
    x0, y0, x1, y1 = box; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; side = max(x1 - x0, y1 - y0) * 1.15
    X0, Y0 = int(round(cx - side / 2)), int(round(cy - side / 2)); X1, Y1 = X0 + max(2, int(round(side))), Y0 + max(2, int(round(side)))
    pad = np.zeros((2, Y1 - Y0, X1 - X0), np.float32)
    sx0, sy0, sx1, sy1 = max(0, X0), max(0, Y0), min(W, X1), min(H, Y1)
    if sx1 > sx0 and sy1 > sy0: pad[:, sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] = cnt[:, sy0:sy1, sx0:sx1]
    out = np.empty((2, S, S), np.uint8); f = (X1 - X0) / S
    for c in range(2):  # keep event counts: sum when shrinking, copy pixels when enlarging
        r = cv2.resize(pad[c], (S, S), interpolation=cv2.INTER_AREA) * f * f if f >= 1 else cv2.resize(pad[c], (S, S), interpolation=cv2.INTER_NEAREST)
        out[c] = np.clip(np.round(r), 0, 255)
    return out


def convert(d):
    """cut all clips of one recording for every window; returns the info dict (written last, marks the recording done)"""
    m = load_meta(d); W, H = m['width'], m['height']; seed = m['config']['seed']; light = m['config']['lighting']; mount = m['config'].get('mono', '')
    sname = os.path.basename(os.path.normpath(d))
    if a.camera not in [c['name'] for c in m['cameras']]: print(f'  {sname}: no {a.camera} camera, skipped'); return None
    rng = np.random.default_rng([a.seed, seed, zlib.crc32(mount.encode())])  # same choices for every lighting of a seed
    fr = load_frames(d); A = json.load(open(os.path.join(d, 'actions.json')))
    ft = np.array([f['t'] for f in fr]); thr = a.min_px * W * H / (1280 * 720)
    hz = m.get('label_hz', 30); span = (a.steps - 1) * a.stride; wmax = int(round(max(windows) * 1000))
    falls = [e for e in A['events'] if e['type'] == 'fall' and e.get('t_start') is not None]
    fall_span = {}
    for e in falls: fall_span.setdefault(e['person'], []).append((e['t_start'] - 1.0, (e.get('t_up') or e['t_start'] + 10) + 1.0))
    roles = {p['id']: p['role'] for p in fr[0]['people']} if fr else {}
    key = lambda kind, pid, t: f'{seed}|{mount}|{kind}|{pid}|{t:.1f}'

    def place(pid, t_start):  # label frames and crop box of a clip, or None if the person is not visible enough
        k0 = int(np.searchsorted(ft, t_start - a.pre)); idx = [k0 + j * a.stride for j in range(a.steps)]
        if idx[0] < 0 or idx[-1] >= len(fr) or ft[idx[0]] * 1e6 < wmax: return None
        vis = []
        for k in idx:
            b = next((b for b in fr[k]['cams'].get(a.camera, {}).get('boxes', []) if b['cls'] == 1 and b['inst'] == pid + 1), None)
            if b and b['pixels'] >= thr: vis.append(b['box'])
        if len(vis) < a.min_visible * a.steps: return None
        return idx, [min(b[0] for b in vis), min(b[1] for b in vis), max(b[2] for b in vis), max(b[3] for b in vis)]

    specs = []; n_skip = 0  # (idx, box, y, action, pid, fall_id, event key, shift)
    for fi, e in enumerate(falls):
        for sh in [0.0] + list(rng.uniform(-0.35, 0.35, a.pos_jitter)):
            p = place(e['person'], e['t_start'] + sh)
            if p is None: n_skip += 1; continue
            specs.append((*p, 1, 'falling', e['person'], fi, key('fall', e['person'], e['t_start']), float(sh)))
    overl = lambda pid, t0, t1: any(t0 < b and t1 > a_ for a_, b in fall_span.get(pid, []))
    conf = [iv for iv in A['intervals'] if iv['action'] in CONFUSERS and iv.get('role') != 'bed_patient']
    easy = [iv for iv in A['intervals'] if iv['action'] in EASY and iv.get('role') != 'bed_patient' and iv['t_end'] - iv['t_start'] > span / hz]
    rng.shuffle(easy); n_conf = n_easy = 0
    for iv in conf:
        if overl(iv['person'], iv['t_start'] - a.pre, iv['t_start'] - a.pre + span / hz): continue
        p = place(iv['person'], iv['t_start'])
        if p: specs.append((*p, 0, iv['action'], iv['person'], -1, key(iv['action'], iv['person'], iv['t_start']), 0.0)); n_conf += 1
    for iv in easy:
        if n_easy >= max(5, a.easy_ratio * n_conf): break
        t = rng.uniform(iv['t_start'], iv['t_end'] - span / hz)
        if overl(iv['person'], t - a.pre, t - a.pre + span / hz): continue
        p = place(iv['person'], t)
        if p: specs.append((*p, 0, iv['action'], iv['person'], -1, key(iv['action'], iv['person'], iv['t_start']), 0.0)); n_easy += 1

    ev = load_events(d, a.camera)
    for w in windows:
        wus = int(round(w * 1000)); xs = []
        for idx, box, *_ in specs:
            x = np.empty((2, a.steps, S, S), np.uint8)
            for j, k in enumerate(idx):
                t1 = round(ft[k] * 1e6); x[:, j] = crop(accumulate(ev, t1 - wus, t1, W, H)[0], box, W, H)
            xs.append(x)
        od = os.path.join(PARTS, tag(w)); os.makedirs(od, exist_ok=True); tmp = os.path.join(od, sname + '.tmp.npz')
        np.savez_compressed(tmp, x=np.stack(xs) if xs else np.zeros((0, 2, a.steps, S, S), np.uint8),
                            y=np.array([s[2] for s in specs], np.int64), action=np.array([s[3] for s in specs], dtype='U32'),
                            role=np.array([roles.get(s[4], '') for s in specs], dtype='U32'), light=np.array([light] * len(specs), dtype='U16'),
                            seed=np.array([seed] * len(specs), np.int64), session=np.array([sname] * len(specs), dtype='U64'),
                            person=np.array([s[4] for s in specs], np.int64), t0=np.array([ft[s[0][0]] for s in specs], np.float32),
                            fall_id=np.array([s[5] for s in specs], np.int64), event=np.array([s[6] for s in specs], dtype='U96'),
                            shift=np.array([s[7] for s in specs], np.float32))
        os.replace(tmp, os.path.join(od, sname + '.npz'))
    del ev
    info = {'session': sname, 'seed': seed, 'light': light, 'mount': mount, 'falls_recorded': [key('fall', e['person'], e['t_start']) for e in falls],
            'clips': len(specs), 'fall_clips': sum(s[2] for s in specs), 'skipped_fall_clips': n_skip, 'windows_ms': windows}
    tmp = os.path.join(INFO, sname + '.tmp'); json.dump(info, open(tmp, 'w')); os.replace(tmp, os.path.join(INFO, sname + '.json'))
    return info


# ---------------------------------------------------------------- 1-2: convert recordings one by one
os.makedirs(INFO, exist_ok=True)
if not a.merge_only:
    sessions = []
    for s in a.recordings:
        if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
        else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
    if not sessions and not glob.glob(os.path.join(INFO, '*.json')): sys.exit('no recordings found')
    for i, d in enumerate(sessions):
        sname = os.path.basename(os.path.normpath(d)); done = os.path.join(INFO, sname + '.json')
        if os.path.exists(done):
            info = json.load(open(done)); ok = set(info.get('windows_ms', [])) >= set(windows)
            print(f'[{i + 1}/{len(sessions)}] {sname}: already converted' + ('' if ok else ' but not for all windows: delete its parts to redo it'))
        else:
            info = convert(d)
            if info is None: continue
            print(f'[{i + 1}/{len(sessions)}] {sname} (seed {info["seed"]}, {info["light"]}, {info["mount"]}): {len(info["falls_recorded"])} falls, '
                  f'{info["fall_clips"]} fall clips, {info["clips"] - info["fall_clips"]} non-fall clips')
            ok = True
        if a.delete_after and ok and os.path.basename(os.path.normpath(d)).startswith('evhosp_') and os.path.exists(os.path.join(d, 'meta.json')):
            shutil.rmtree(d); print(f'      deleted {d}')

# ---------------------------------------------------------------- 3: merge all parts, split by seed
infos = [json.load(open(p)) for p in sorted(glob.glob(os.path.join(INFO, '*.json')))]
if not infos: sys.exit('nothing to merge')
for w in windows:
    od = os.path.join(a.out, tag(w)); os.makedirs(od, exist_ok=True)
    parts = {sp: [] for sp in ('train', 'val', 'test')}
    for inf in infos:
        p = os.path.join(PARTS, tag(w), inf['session'] + '.npz')
        if not os.path.exists(p): print(f'  {tag(w)}: no part for {inf["session"]}'); continue
        z = dict(np.load(p)); sp = split_of(inf['seed'])
        keep = np.ones(len(z['y']), bool) if sp == 'train' else z['shift'] == 0  # shifted copies only for training
        parts[sp].append({k: v[keep] for k, v in z.items()})
    for sp, L in parts.items():
        if not L or not sum(len(q['y']) for q in L): continue
        B = {k: np.concatenate([q[k] for q in L]) for k in L[0]}
        np.savez_compressed(os.path.join(od, sp + '.npz'), **B, window_ms=w, steps=a.steps, stride=a.stride)
        y = B['y']; acts = {str(k): int(v) for k, v in zip(*np.unique(B["action"][y == 0], return_counts=True))}
        seen = {k for inf in infos if split_of(inf['seed']) == sp for k in inf['falls_recorded']}
        uf = set(B['event'][y == 1]); un = set(B['event'][y == 0]); ua = {}
        for k in un: ua[k.split('|')[2]] = ua.get(k.split('|')[2], 0) + 1
        seeds = sorted({int(s) for s in B['seed']})
        print(f'{tag(w):7s} {sp:5s} {len(y):6d} clips   fall {int(y.sum())}   non-fall {int((y == 0).sum())} {acts}   seeds {seeds[0]}-{seeds[-1]} ({len(seeds)})')
        print(f'{"":7s} {sp:5s} unique events (lightings and shifted copies counted once): falls {len(uf)} of {len(seen)} recorded   non-fall {len(un)} {dict(sorted(ua.items()))}')
json.dump({'windows_ms': windows, 'camera': a.camera, 'steps': a.steps, 'stride': a.stride, 'size': S, 'pre_s': a.pre, 'val_seeds': sorted(val), 'test_seeds': sorted(test),
           'confusers': sorted(CONFUSERS), 'easy': sorted(EASY), 'recordings': [i['session'] for i in infos]}, open(os.path.join(a.out, 'summary.json'), 'w'), indent=1)
print('wrote', os.path.abspath(a.out))
