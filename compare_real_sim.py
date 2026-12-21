#!/usr/bin/env python3
"""Measure how simulated event frames differ from real ones (sim-to-real gap), on colour event frames
(ON green, OFF red, black background).  Needs numpy, pillow, scipy.

  python compare_real_sim.py --real /path/real_10ms_pngs --sim yolo_datasets/detect_10ms/images/train --n 500
  python compare_real_sim.py --real /path/real --real-filter Light_Off --sim yolo_datasets/detect_10ms/images/train --sim-filter _night_

Use clean frames (not images with labels drawn on them).

Both sets are brought to the same size (--size, default 640x360) by keeping a pixel active if any pixel in its block
was active. Statistics (mean, std over frames):
  active_%         share of pixels with an event
  on_share         ON / (ON + OFF) events
  isolated_%       active pixels with no active neighbour (speckle / noise)
  neighbour_fill   mean share of the 8 neighbours that are active, for active pixels (low = grainy, high = solid lines)
  edge_width_px    mean width of event bands across their orientation (distance-transform estimate)
  row_spread       std of active share across image rows / mean (how concentrated events are, e.g. floor vs walls)
  bottom_third_%   share of all events in the bottom third of the image (floor)
"""
import argparse, glob, os, random
import numpy as np
from PIL import Image
from scipy import ndimage

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--real', required=True); ap.add_argument('--sim', required=True)
ap.add_argument('--n', type=int, default=300, help='frames sampled from each set'); ap.add_argument('--size', default='640x360')
ap.add_argument('--real-filter', default='', help='only real files whose name contains this text, e.g. Light_Off'); ap.add_argument('--sim-filter', default='', help='only sim files whose name contains this text, e.g. _night_')
ap.add_argument('--out', default='sim_real_gap.csv'); ap.add_argument('--seed', type=int, default=0)
a = ap.parse_args(); TW, TH = map(int, a.size.split('x'))

def files(d, flt=''):
    fs = [f for e in ('png', 'jpg', 'jpeg') for f in glob.glob(os.path.join(d, '**', '*.' + e), recursive=True) if flt in os.path.basename(f)]
    random.Random(a.seed).shuffle(fs); return fs[:a.n]

def load(p):
    im = np.asarray(Image.open(p).convert('RGB')).astype(np.int16); r, g, b = im[..., 0], im[..., 1], im[..., 2]
    on = (g > 100) & (g > r + 40); off = (r > 100) & (r > g + 40)
    H, W = on.shape; fy, fx = max(1, H // TH), max(1, W // TW)
    def pool(m):
        m = m[:TH * fy, :TW * fx]; return m.reshape(TH, fy, TW, fx).any(axis=(1, 3)) if (fy > 1 or fx > 1) else m
    on, off = pool(on), pool(off)
    if on.shape != (TH, TW):  # sizes that are not whole multiples: nearest resize
        on = np.asarray(Image.fromarray(on).resize((TW, TH), Image.NEAREST)); off = np.asarray(Image.fromarray(off).resize((TW, TH), Image.NEAREST))
    return on, off

K = np.ones((3, 3), int); K[1, 1] = 0
def stats(on, off):
    act = on | off; n = act.sum()
    if n == 0: return None
    nb = ndimage.convolve(act.astype(int), K, mode='constant')
    dist = ndimage.distance_transform_edt(ndimage.binary_closing(act, iterations=1))
    ridge = (dist >= ndimage.maximum_filter(dist, size=3)) & (dist > 0)
    rows = act.mean(1)
    return {'active_%': 100 * n / act.size, 'on_share': on.sum() / max(1, on.sum() + off.sum()),
            'isolated_%': 100 * ((nb == 0) & act).sum() / n, 'neighbour_fill': (nb[act] / 8).mean(),
            'edge_width_px': 2 * dist[ridge].mean() if ridge.any() else 0, 'row_spread': rows.std() / max(1e-9, rows.mean()),
            'bottom_third_%': 100 * act[2 * TH // 3:].sum() / n}

res = {}
for name, d, flt in (('real', a.real, a.real_filter), ('sim', a.sim, a.sim_filter)):
    S = [s for s in (stats(*load(p)) for p in files(d, flt)) if s]
    if not S: raise SystemExit(f'no usable frames in {d}')
    res[name] = {k: (np.mean([s[k] for s in S]), np.std([s[k] for s in S])) for k in S[0]}; res[name]['frames'] = len(S)
keys = [k for k in res['real'] if k != 'frames']
print(f"{'statistic':16s} {'real':>18s} {'sim':>18s} {'sim/real':>9s}   ({res['real']['frames']} real, {res['sim']['frames']} sim frames at {TW}x{TH})")
with open(a.out, 'w') as f:
    f.write('statistic,real_mean,real_std,sim_mean,sim_std,ratio\n')
    for k in keys:
        (rm, rs), (sm, ss) = res['real'][k], res['sim'][k]; ratio = sm / rm if rm else float('nan')
        print(f'{k:16s} {rm:9.3f} ± {rs:<7.3f} {sm:9.3f} ± {ss:<7.3f} {ratio:9.2f}')
        f.write(f'{k},{rm:.5f},{rs:.5f},{sm:.5f},{ss:.5f},{ratio:.4f}\n')
print('wrote', a.out)
