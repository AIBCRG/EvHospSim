#!/usr/bin/env python3
"""Export a few event frames for the paper's qualitative figures (falls, time to collision, accumulation windows).

  python export_paper_frames.py recordings --fall-datasets fall_datasets --test-seeds 9,10 --out paper_frames.npz

Reads (nothing is changed):
  recordings/evhosp_*         test recordings (seeds 9 and 10); events_<cam>.bin, frames.jsonl, actions.json, rgb_frames.jsonl
  fall_datasets/<W>ms/test.npz the fall clips already cut by fall_dataset.py (optional)
Writes one small file, paper_frames.npz (a few MB), for the qualitative figures. Put evtools.py next to this script.

What it picks (all from the test seeds):
  fall     the fall seen largest by a camera: 8 full event frames (10 ms) from 0.5 s before to 2.3 s after the fall starts,
           the person's box in each, the same moment at 5/10/20/33 ms, and the aligned RGB frames if the camera is ev_left
  ttc      the person who comes closest to the robot on a collision course (ev_left): 6 frames as TTC drops from about 4 s
           to the closest point, with TTC, gap and closing speed, plus the TTC and gap time series of the whole approach
  windows  one moment with a close, moving person at 5/10/20/33 ms (ev_left) plus the RGB frame
  clips    one fall clip and one look-alike clip (bending or picking up) from fall_datasets, for every window
Frames are binned 2x2 (640x360 for a 1280x720 recording) to keep the file small.
"""
import argparse, glob, json, os, sys
import numpy as np
import cv2

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from evtools import load_meta, load_frames, load_events, accumulate  # noqa: E402

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('recordings', nargs='+'); ap.add_argument('--fall-datasets', default='fall_datasets')
ap.add_argument('--test-seeds', default='9,10'); ap.add_argument('--light', default='night', help='preferred lighting for the ttc and window examples')
ap.add_argument('--bin', type=int, default=2); ap.add_argument('--out', default='paper_frames.npz')
a = ap.parse_args(); F = a.bin; WINS = [5, 10, 20, 33]
test = {int(s) for s in a.test_seeds.split(',') if s}

sessions = []
for s in a.recordings:
    if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
    else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
sessions = [d for d in sessions if load_meta(d)['config']['seed'] in test]
if not sessions: sys.exit('no test recordings found (check --test-seeds)')
print(f'{len(sessions)} test recordings')
out = {}


def frame(ev, t, w_ms, W, H):
    t1 = int(round(t * 1e6)); return accumulate(ev, t1 - int(w_ms * 1000), t1, W, H, F)[0]  # [2, H/F, W/F]


def box_of(f, cam, pid):
    b = next((b for b in f['cams'].get(cam, {}).get('boxes', []) if b['cls'] == 1 and b['inst'] == pid + 1), None)
    return (np.array(b['box'], np.float32) / F, b['pixels']) if b else (np.full(4, np.nan, np.float32), 0)


def rgb_at(d, t, W, H):
    jl = os.path.join(d, 'rgb_frames.jsonl')
    if not os.path.exists(jl): return None
    rg = [json.loads(l) for l in open(jl) if l.strip()]
    if not rg: return None
    r = min(rg, key=lambda r: abs((r['t_start'] + r['t_end']) / 2 - t)); img = cv2.imread(os.path.join(d, r['file']))
    return None if img is None else cv2.resize(img, (W // F, H // F), interpolation=cv2.INTER_AREA)[:, :, ::-1]


# ------------------------------------------------------------------ 1. fall seen largest by any event camera
best = None
for d in sessions:
    m = load_meta(d); fr = load_frames(d); ft = np.array([f['t'] for f in fr])
    A = json.load(open(os.path.join(d, 'actions.json')))
    cams = [c['name'] for c in m['cameras'] if c['name'].startswith('ev')]
    for e in A['events']:
        if e['type'] != 'fall' or e.get('t_start') is None: continue
        k = int(np.searchsorted(ft, e['t_start'] + 0.8)); k = min(k, len(fr) - 1)
        for cam in cams:
            px = box_of(fr[k], cam, e['person'])[1] * (1.3 if cam == 'ev_left' else 1.0)  # prefer the robot camera (RGB aligned)
            if best is None or px > best[0]: best = (px, d, cam, e['person'], e['t_start'])
if best and best[0] > 0:
    _, d, cam, pid, t0 = best; m = load_meta(d); W, H = m['width'], m['height']; fr = load_frames(d); ft = np.array([f['t'] for f in fr])
    ev = load_events(d, cam); ts = t0 - 0.5 + 0.4 * np.arange(8)
    out['fall_frames'] = np.stack([frame(ev, t, 10, W, H) for t in ts]); out['fall_t'] = (ts - t0).astype(np.float32)
    out['fall_boxes'] = np.stack([box_of(fr[min(int(np.searchsorted(ft, t)), len(fr) - 1)], cam, pid)[0] for t in ts])
    tk = t0 + 0.7; out['fall_windows'] = np.stack([frame(ev, tk, w, W, H) for w in WINS]); out['fall_windows_t'] = np.float32(tk - t0)
    if cam == 'ev_left':
        rg = [rgb_at(d, t, W, H) for t in ts]
        if all(r is not None for r in rg): out['fall_rgb'] = np.stack(rg)
    out['fall_info'] = np.array(json.dumps({'session': os.path.basename(d), 'camera': cam, 'person': pid, 'light': m['config']['lighting']}))
    print(f'fall: {os.path.basename(d)} {cam} person {pid}'); del ev
else: print('fall: no fall found in the test recordings')

# ------------------------------------------------------------------ 2. closest approach on a collision course (robot camera)
best = None
for d in sessions:
    m = load_meta(d); fr = load_frames(d); light = m['config']['lighting']
    tr = {}
    for k, f in enumerate(fr):
        S = f.get('safety')
        if not S: continue
        vis = {b['inst'] - 1: b['pixels'] for b in f['cams'].get('ev_left', {}).get('boxes', []) if b['cls'] == 1}
        for p in S['people']:
            if p.get('role') == 'bed_patient' or p['id'] not in vis or vis[p['id']] < 1500: continue
            tr.setdefault(p['id'], []).append((k, f['t'], p['ttc'], p['surface_distance'], p['closing_speed']))
    for pid, L in tr.items():
        tt = [x[2] for x in L if x[2] is not None]
        if not tt: continue
        score = -min(tt) + (0.5 if light == a.light else 0)
        if best is None or score > best[0]: best = (score, d, pid)
if best:
    _, d, pid = best; m = load_meta(d); W, H = m['width'], m['height']; fr = load_frames(d)
    rows = [(k, f['t'], p['ttc'], p['surface_distance'], p['closing_speed']) for k, f in enumerate(fr) if f.get('safety')
            for p in f['safety']['people'] if p['id'] == pid]
    k_min = min((r for r in rows if r[2] is not None), key=lambda r: r[2])[0]
    run = [r for r in rows if r[0] <= k_min]
    j = len(run) - 1  # walk back while the person stays on a collision course
    while j > 0 and run[j - 1][2] is not None and run[j - 1][0] == run[j][0] - 1 and run[j - 1][2] < 6: j -= 1
    run = run[j:]
    arr = np.array([[r[1], r[2], r[3], r[4]] for r in run], np.float64); out['ttc_series'] = arr.astype(np.float32)  # t, ttc, gap, closing
    targets = [4, 3, 2, 1.5, 1, 0.5]; ks = []
    for tg in targets:
        i = int(np.argmin(np.abs(arr[:, 1] - tg)))
        if not ks or run[i][0] != ks[-1]: ks.append(run[i][0])
    ev = load_events(d, 'ev_left'); out['ttc_frames'] = np.stack([frame(ev, fr[k]['t'], 10, W, H) for k in ks])
    out['ttc_boxes'] = np.stack([box_of(fr[k], 'ev_left', pid)[0] for k in ks])
    lab = {r[0]: r for r in rows}; out['ttc_labels'] = np.array([[fr[k]['t'], lab[k][2] if lab[k][2] is not None else np.nan, lab[k][3], lab[k][4]] for k in ks], np.float32)
    rg = [rgb_at(d, fr[k]['t'], W, H) for k in ks]
    if all(r is not None for r in rg): out['ttc_rgb'] = np.stack(rg)
    out['ttc_info'] = np.array(json.dumps({'session': os.path.basename(d), 'person': pid, 'light': m['config']['lighting']}))
    print(f'ttc: {os.path.basename(d)} person {pid}, min TTC {np.nanmin(arr[:, 1]):.2f} s, {len(ks)} frames')
    # ------------------------------------------------------------------ 3. accumulation windows at one moment (TTC about 1.5 s)
    k = ks[min(3, len(ks) - 1)]
    out['win_frames'] = np.stack([frame(ev, fr[k]['t'], w, W, H) for w in WINS]); out['win_box'] = box_of(fr[k], 'ev_left', pid)[0]
    r = rgb_at(d, fr[k]['t'], W, H)
    if r is not None: out['win_rgb'] = r
    del ev
else: print('ttc: no approach found')

# ------------------------------------------------------------------ 4. fall and look-alike clips from fall_datasets
for w in WINS:
    p = os.path.join(a.fall_datasets, f'{w}ms', 'test.npz')
    if not os.path.exists(p): continue
    z = np.load(p)
    if 'clip_idx' not in out:
        mass = z['x'].reshape(len(z['y']), -1).astype(np.int64).sum(1)
        fi = int(np.argmax(np.where(z['y'] == 1, mass, -1)))
        cand = np.where(np.isin(z['action'], ['bending', 'picking_up']), mass, -1); ci = int(np.argmax(cand))
        out['clip_idx'] = np.array([fi, ci]); out['clip_action'] = np.array([str(z['action'][fi]), str(z['action'][ci])])
        out['clip_light'] = np.array([str(z['light'][fi]), str(z['light'][ci])])
    fi, ci = out['clip_idx']; out[f'clip_{w}ms'] = np.stack([z['x'][fi], z['x'][ci]])  # [2 clips, 2 pol, T, S, S]
if 'clip_idx' in out: print('clips:', list(out['clip_action']))
else: print('clips: no fall_datasets/<W>ms/test.npz found')

out['windows_ms'] = np.array(WINS); out['bin'] = np.array(F)
np.savez_compressed(a.out, **out); print(f'wrote {a.out} ({os.path.getsize(a.out) / 1e6:.1f} MB): {sorted(out)}')
