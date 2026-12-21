#!/usr/bin/env python3
"""Build a time-to-collision (TTC) dataset from the recordings, one per accumulation window.

  python ttc_dataset.py recordings --windows 5,10,20,33 --out ttc_datasets

One sample = one person visible in the robot's left event camera at one label time. For each sample:
  input   x      uint8 [2K, 96, 48]  ON/OFF event counts in a crop around the person, for the K consecutive windows that end at
                                     the label time (oldest first), so a model can see the person grow or move
          geom   float [6]           box centre x, y, width, height (normalised to the image), box bottom y, visible-pixel share
  targets ttc    float               seconds until robot and person touch at current velocities (NaN = not on a collision course)
          inv_ttc float              1 / ttc, clipped to [0, 4] (0 = not approaching): well defined for every sample
          risk   int                 0 safe (no collision course or TTC > 3 s), 1 warning (1-3 s), 2 critical (< 1 s)
          gap, closing               footprint gap (m) and closing speed (m/s), for analysis
  meta    seed, light, session, frame, person, box height now and one label frame earlier (for the geometric baseline)

Files: ttc_datasets/<W>ms/{train,val,test}.npz, split by seed (--val-seeds 8 --test-seeds 9,10), and ttc_datasets/summary.json.
Most people are not on a collision course; --keep-safe keeps that share of them (default 0.3) to keep the set balanced.
"""
import argparse, glob, json, os, sys
import numpy as np
import cv2

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from evtools import load_meta, load_frames, load_events, accumulate  # noqa: E402

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('recordings', nargs='+'); ap.add_argument('--out', default='ttc_datasets')
ap.add_argument('--windows', default='5,10,20,33'); ap.add_argument('--k', type=int, default=3, help='consecutive windows per sample')
ap.add_argument('--camera', default='ev_left'); ap.add_argument('--every', type=int, default=2, help='use every Nth label frame')
ap.add_argument('--min-px', type=int, default=300, help='minimum visible pixels of the person (at 1280x720; scaled to the recorded size)')
ap.add_argument('--keep-safe', type=float, default=0.3, help='share of not-approaching samples to keep')
ap.add_argument('--crop', default='48x96', help='crop size WxH'); ap.add_argument('--val-seeds', default='8'); ap.add_argument('--test-seeds', default='9,10')
ap.add_argument('--seed', type=int, default=0)
a = ap.parse_args()
CW, CH = map(int, a.crop.split('x')); rng = np.random.default_rng(a.seed)
val = {int(s) for s in a.val_seeds.split(',') if s}; test = {int(s) for s in a.test_seeds.split(',') if s}

sessions = []
for s in a.recordings:
    if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
    else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
if not sessions: sys.exit('no recordings found')
windows = [float(w) for w in a.windows.split(',')]
tag = lambda w: ('%g' % w).replace('.', 'p') + 'ms'

def risk_of(t): return 0 if t is None or t > 3 else (2 if t < 1 else 1)

def crop(cnt, box, W, H):
    x0, y0, x1, y1 = box; cx, cy, bw, bh = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 1.2, (y1 - y0) * 1.1
    bw = max(bw, bh * CW / CH); bh = max(bh, bw * CH / CW)  # keep the crop aspect, centred on the person
    X0, Y0, X1, Y1 = int(round(cx - bw / 2)), int(round(cy - bh / 2)), int(round(cx + bw / 2)), int(round(cy + bh / 2))
    out = np.zeros((cnt.shape[0], CH, CW), np.uint8)
    pad = np.zeros((cnt.shape[0], Y1 - Y0, X1 - X0), np.float32)
    sx0, sy0, sx1, sy1 = max(0, X0), max(0, Y0), min(W, X1), min(H, Y1)
    if sx1 <= sx0 or sy1 <= sy0: return out
    pad[:, sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] = cnt[:, sy0:sy1, sx0:sx1]
    for c in range(cnt.shape[0]):
        # area resize keeps total event mass per area; scale so values stay in a useful uint8 range
        r = cv2.resize(pad[c], (CW, CH), interpolation=cv2.INTER_AREA) * ((X1 - X0) * (Y1 - Y0) / (CW * CH)) ** 0.5
        out[c] = np.clip(np.round(r * 16), 0, 255).astype(np.uint8)
    return out

for w in windows:
    wus = int(round(w * 1000)); buf = {sp: {k: [] for k in ('x', 'geom', 'ttc', 'inv_ttc', 'risk', 'gap', 'closing', 'seed', 'light', 'frame', 'person', 'h_now', 'h_prev', 'dt_prev', 'session')} for sp in ('train', 'val', 'test')}
    for d in sessions:
        m = load_meta(d); W, H = m['width'], m['height']; seed = m['config']['seed']; light = m['config']['lighting']
        sp = 'test' if seed in test else 'val' if seed in val else 'train'
        fr = load_frames(d); ev = load_events(d, a.camera); thr = a.min_px * W * H / (1280 * 720); prev_h = {}
        sname = os.path.basename(os.path.normpath(d)); n0 = len(buf[sp]['ttc'])
        for k, f in enumerate(fr):
            S = f.get('safety'); boxes = {b['inst'] - 1: b for b in f['cams'].get(a.camera, {}).get('boxes', []) if b['cls'] == 1}
            hp = prev_h; prev_h = {pid: (b['box'][3] - b['box'][1], f['t']) for pid, b in boxes.items()}
            if not S or k % a.every: continue
            t1 = round(f['t'] * 1e6)
            if t1 < wus * a.k: continue
            per = {p['id']: p for p in S['people']}; cnts = None
            for pid, b in boxes.items():
                p = per.get(pid)
                if p is None or p['role'] == 'bed_patient' or b['pixels'] < thr: continue
                ttc = p['ttc']
                if risk_of(ttc) == 0 and (ttc is None) and rng.random() > a.keep_safe: continue
                if cnts is None:
                    cnts = np.concatenate([accumulate(ev, t1 - (a.k - j) * wus, t1 - (a.k - j - 1) * wus, W, H)[0] for j in range(a.k)], 0)
                x0, y0, x1, y1 = b['box']; B = buf[sp]
                B['x'].append(crop(cnts, b['box'], W, H))
                B['geom'].append([(x0 + x1) / 2 / W, (y0 + y1) / 2 / H, (x1 - x0) / W, (y1 - y0) / H, y1 / H, b['pixels'] / (W * H)])
                B['ttc'].append(np.nan if ttc is None else ttc); B['inv_ttc'].append(0.0 if ttc is None else min(4.0, 1.0 / max(ttc, 1e-3)))
                B['risk'].append(risk_of(ttc)); B['gap'].append(p['surface_distance']); B['closing'].append(p['closing_speed'])
                B['seed'].append(seed); B['light'].append(light); B['frame'].append(k); B['person'].append(pid); B['session'].append(sname)
                B['h_now'].append(y1 - y0)
                if pid in hp: B['h_prev'].append(hp[pid][0]); B['dt_prev'].append(f['t'] - hp[pid][1])
                else: B['h_prev'].append(np.nan); B['dt_prev'].append(np.nan)
        print(f'  {w:g} ms  {sname} (seed {seed}, {light}) -> {sp}: {len(buf[sp]["ttc"]) - n0} samples')
    od = os.path.join(a.out, tag(w)); os.makedirs(od, exist_ok=True)
    for sp, B in buf.items():
        if not B['ttc']: continue
        np.savez_compressed(os.path.join(od, sp + '.npz'), x=np.stack(B['x']), geom=np.array(B['geom'], np.float32), ttc=np.array(B['ttc'], np.float32),
                            inv_ttc=np.array(B['inv_ttc'], np.float32), risk=np.array(B['risk'], np.int64), gap=np.array(B['gap'], np.float32), closing=np.array(B['closing'], np.float32),
                            seed=np.array(B['seed']), light=np.array(B['light']), frame=np.array(B['frame']), person=np.array(B['person']), session=np.array(B['session']),
                            h_now=np.array(B['h_now'], np.float32), h_prev=np.array(B['h_prev'], np.float32), dt_prev=np.array(B['dt_prev'], np.float32), window_ms=w, k=a.k)
        r = np.bincount(B['risk'], minlength=3)
        print(f'{tag(w):7s} {sp:5s} {len(B["ttc"]):7d} samples   safe {r[0]}  warning {r[1]}  critical {r[2]}')
json.dump({'windows_ms': windows, 'k': a.k, 'crop': [CW, CH], 'camera': a.camera, 'every': a.every, 'keep_safe': a.keep_safe, 'val_seeds': sorted(val), 'test_seeds': sorted(test), 'sessions': len(sessions)},
          open(os.path.join(a.out, 'summary.json'), 'w'), indent=1)
print('wrote', os.path.abspath(a.out))
