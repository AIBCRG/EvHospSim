#!/usr/bin/env python3
"""Zero-shot test of the simulator fall models (fall_train.py) on the real PAF fall dataset (DAVIS346, Miao et al. 2019).

  python paf_test.py PAF.zip --windows 5,10,20,33 --device cuda

Input   the PAF zip (or its unpacked folder) with one folder per action, each holding .aedat files (AEDAT 2.0, 346 x 260).
        A folder whose name contains "fall" is a fall (1); every other folder (picking up, sit-down, tying shoes) is a
        non-fall (0).
Clips   made the same way as fall_dataset.py makes them from the simulator: 16 steps, 4/30 s apart (2.0 s), each step the
        ON / OFF event counts of the W ms before it, cropped to a square around the person and resized to 64 x 64 with
        the counts kept (summed when shrinking). PAF has no person boxes, so the crop is the main moving blob of the
        clip's events; pixels that fire all the time (flicker, hot pixels) are removed first. PAF has no fall times either, so each recording is scanned with clips every
        --scan-step s, and the recording's score is the highest clip score.
Test    runs_fall/<W>ms/best.pt on the clips of the same window. No training or tuning on PAF: threshold 0.5.
Output  results/paf_results.csv   per window: F1, precision, recall, specificity, accuracy, AUROC (95% bootstrap
                                  intervals over recordings), counts
        results/paf_per_class.csv per window and PAF action: share of recordings called a fall
        results/paf_scores.csv    per recording and window: its score
        results/paf_examples.png  one clip of each action (check that the person is upright and centred)
        paf_clips/<W>ms.npz       the converted clips (re-used on the next run)
"""
import argparse, csv, glob, os, sys, tempfile, zipfile
import numpy as np
import cv2

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('paf', help='PAF zip file or unpacked folder')
ap.add_argument('--windows', default='5,10,20,33'); ap.add_argument('--runs', default='runs_fall')
ap.add_argument('--device', default='cuda'); ap.add_argument('--results', default='results'); ap.add_argument('--clips', default='paf_clips')
ap.add_argument('--steps', type=int, default=16); ap.add_argument('--stride-s', type=float, default=4 / 30, help='time between clip steps (s), as in the simulator clips')
ap.add_argument('--size', type=int, default=64); ap.add_argument('--scan-step', type=float, default=0.2, help='seconds between scanned clip starts')
ap.add_argument('--min-events', type=int, default=3000, help='skip clips with fewer events in the crop (empty scene)')
ap.add_argument('--swap-polarity', action='store_true', help='swap ON and OFF (check only; the default follows jAER: polarity bit 1 = ON)')
ap.add_argument('--thr', type=float, default=0.5); ap.add_argument('--boot', type=int, default=1000)
ap.add_argument('--rebuild', action='store_true', help='convert again even if paf_clips/<W>ms.npz exists')
a = ap.parse_args()
W_, H_ = 346, 260; S = a.size
wins = [float(w) for w in a.windows.split(',') if w.strip()]
tag = lambda w: ('%g' % w).replace('.', 'p') + 'ms'


# ---------------------------------------------------------------- reading AEDAT 2.0 (DAVIS346, as in the PAF repo's reader)
def read_aedat2(path):
    raw = open(path, 'rb').read(); p = 0
    while p < len(raw) and raw[p:p + 1] == b'#':            # ASCII header lines start with '#'
        q = raw.find(b'\n', p); p = len(raw) if q < 0 else q + 1
    d = np.frombuffer(raw[p:p + (len(raw) - p) // 8 * 8], dtype='>u4').reshape(-1, 2)
    ad, ts = d[:, 0], d[:, 1].astype(np.int64)
    keep = ((ad & 0x80000000) == 0) & ((ad & 0x400) == 0)    # DVS events only (no APS / IMU / external input events)
    ad, ts = ad[keep], ts[keep]
    x = (W_ - 1 - ((ad & 0x003FF000) >> 12)).astype(np.int32)  # jAER x is mirrored
    y = (H_ - 1 - ((ad & 0x7FC00000) >> 22)).astype(np.int32)  # jAER y points up; images point down
    on = ((ad & 0x800) >> 11).astype(np.uint8)
    if a.swap_polarity: on = 1 - on
    ok = (x >= 0) & (x < W_) & (y >= 0) & (y < H_); x, y, on, ts = x[ok], y[ok], on[ok], ts[ok]
    o = np.argsort(ts, kind='stable'); ts = ts[o] - ts[o][0] if len(ts) else ts
    return ts, x[o], y[o], on[o]


def counts(ev, t0, t1):
    ts, x, y, on = ev; i, j = np.searchsorted(ts, [t0, t1])
    idx = (1 - on[i:j].astype(np.int64)) * (H_ * W_) + y[i:j] * W_ + x[i:j]   # channel 0 = ON, 1 = OFF (as evtools.accumulate)
    return np.bincount(idx, minlength=2 * H_ * W_).reshape(2, H_, W_).astype(np.float32)


def hot_pixels(ev, bin_s=0.5):
    """pixels that fire all the time (flicker, hot pixels): median count over 0.5 s bins >= 2; a moving person is not there for most bins"""
    ts, x, y, _ = ev
    if not len(ts): return np.zeros((H_, W_), bool)
    nb = max(1, int(ts[-1] / (bin_s * 1e6)) + 1); b = np.minimum(nb - 1, ts // int(bin_s * 1e6))
    c = np.bincount(b * (H_ * W_) + y * W_ + x, minlength=nb * H_ * W_).reshape(nb, H_, W_)
    return np.median(c, 0) >= 2


def person_box(cnt):
    """box around the main moving blob: counts summed in 4 x 4 cells, smoothed, cells above 20 % of the peak,
    connected regions holding at least 20 % of the largest one's events"""
    m = cnt.sum(0); f = 4; g = cv2.resize(m, (W_ // f, H_ // f), interpolation=cv2.INTER_AREA) * f * f
    g = cv2.GaussianBlur(g, (0, 0), 1.0)
    if g.max() <= 0: return None
    mask = (g >= 0.2 * g.max()).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    if n <= 1: return None
    mass = np.array([g[lab == k].sum() for k in range(1, n)]); keep = [k + 1 for k in range(n - 1) if mass[k] >= 0.2 * mass.max()]
    ys, xs = np.nonzero(np.isin(lab, keep))
    return [xs.min() * f, ys.min() * f, (xs.max() + 1) * f, (ys.max() + 1) * f]


def crop(cnt, box):  # same as fall_dataset.py
    x0, y0, x1, y1 = box; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; side = max(x1 - x0, y1 - y0) * 1.15
    X0, Y0 = int(round(cx - side / 2)), int(round(cy - side / 2)); X1, Y1 = X0 + max(2, int(round(side))), Y0 + max(2, int(round(side)))
    pad = np.zeros((2, Y1 - Y0, X1 - X0), np.float32)
    sx0, sy0, sx1, sy1 = max(0, X0), max(0, Y0), min(W_, X1), min(H_, Y1)
    if sx1 > sx0 and sy1 > sy0: pad[:, sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] = cnt[:, sy0:sy1, sx0:sx1]
    out = np.empty((2, S, S), np.uint8); f = (X1 - X0) / S
    for c in range(2):
        r = cv2.resize(pad[c], (S, S), interpolation=cv2.INTER_AREA) * f * f if f >= 1 else cv2.resize(pad[c], (S, S), interpolation=cv2.INTER_NEAREST)
        out[c] = np.clip(np.round(r), 0, 255)
    return out


# ---------------------------------------------------------------- 1. find the recordings
src = a.paf; tmpdir = None
if zipfile.is_zipfile(src):
    tmpdir = tempfile.mkdtemp(prefix='paf_'); print('unpacking', src, '...'); zipfile.ZipFile(src).extractall(tmpdir); src = tmpdir
files = sorted(glob.glob(os.path.join(src, '**', '*.aedat'), recursive=True))
if not files: sys.exit(f'no .aedat files in {a.paf}')
recs = []
for f in files:
    cls = os.path.basename(os.path.dirname(f)); recs.append((f, cls, int('fall' in cls.lower())))
ncls = {}
for _, c, _ in recs: ncls[c] = ncls.get(c, 0) + 1
print(f'{len(recs)} recordings: ' + ', '.join(f'{c} {n}' + (' (fall)' if 'fall' in c.lower() else '') for c, n in sorted(ncls.items())))

# ---------------------------------------------------------------- 2. convert to clips, all windows at once
span = (a.steps - 1) * a.stride_s
todo = [w for w in wins if a.rebuild or not os.path.exists(os.path.join(a.clips, tag(w) + '.npz'))]
if todo:
    buf = {w: {'x': [], 'rec': [], 't0': []} for w in todo}; n_ev = []
    for ri, (f, cls, y) in enumerate(recs):
        ev = read_aedat2(f); hot = hot_pixels(ev); ev = tuple(v[~hot[ev[2], ev[1]]] for v in ev); dur = ev[0][-1] / 1e6 if len(ev[0]) else 0; n_ev.append(len(ev[0]))
        wmax = max(todo) / 1000; starts = np.arange(wmax, max(wmax, dur - span) + 1e-9, a.scan_step)
        for t0 in starts:
            tt = [t0 + j * a.stride_s for j in range(a.steps)]
            if tt[-1] > dur: continue
            box = person_box(counts(ev, int((t0 - wmax) * 1e6), int(tt[-1] * 1e6)))
            if box is None: continue
            for w in todo:
                st = [counts(ev, int((t - w / 1000) * 1e6), int(t * 1e6)) for t in tt]
                if sum(c.sum() for c in st) < a.min_events * w / 33.3: continue
                buf[w]['x'].append(np.stack([crop(c, box) for c in st], 1)); buf[w]['rec'].append(ri); buf[w]['t0'].append(t0)
        if (ri + 1) % 20 == 0 or ri + 1 == len(recs): print(f'  converted {ri + 1}/{len(recs)} recordings')
    os.makedirs(a.clips, exist_ok=True)
    for w in todo:
        B = buf[w]
        np.savez_compressed(os.path.join(a.clips, tag(w) + '.npz'), x=np.stack(B['x']) if B['x'] else np.zeros((0, 2, a.steps, S, S), np.uint8),
                            rec=np.array(B['rec'], np.int64), t0=np.array(B['t0'], np.float32), window_ms=w,
                            files=np.array([os.path.relpath(r[0], src) for r in recs]), cls=np.array([r[1] for r in recs]), y=np.array([r[2] for r in recs], np.int64))
        print(f'  {tag(w)}: {len(B["x"])} clips from {len(set(B["rec"]))} of {len(recs)} recordings -> {os.path.join(a.clips, tag(w) + ".npz")}')
    print(f'  events per recording: median {int(np.median(n_ev)):,}')

# example picture: one clip of each action, 8 of its 16 steps (ON green, OFF red)
os.makedirs(a.results, exist_ok=True)
Z = np.load(os.path.join(a.clips, tag(wins[0]) + '.npz'))
rows = []
for c in sorted(set(Z['cls'].tolist())):
    ri = [i for i in range(len(Z['cls'])) if Z['cls'][i] == c]; k = np.flatnonzero(np.isin(Z['rec'], ri))
    if not len(k): continue
    x = Z['x'][k[len(k) // 2]].astype(np.float32); tiles = []
    for j in range(0, a.steps, 2):
        im = np.zeros((S, S, 3), np.float32); g = np.clip(x[0, j] / max(1, np.percentile(x[:, j], 99)), 0, 1); r = np.clip(x[1, j] / max(1, np.percentile(x[:, j], 99)), 0, 1)
        im[..., 1] = g; im[..., 2] = r; tiles.append(cv2.resize((im * 255).astype(np.uint8), (128, 128), interpolation=cv2.INTER_NEAREST))
    row = np.concatenate(tiles, 1); cv2.putText(row, c, (4, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1); rows.append(row)
if rows: cv2.imwrite(os.path.join(a.results, 'paf_examples.png'), np.concatenate(rows, 0)); print('wrote', os.path.join(a.results, 'paf_examples.png'))

# ---------------------------------------------------------------- 3. test the simulator models
try:
    import torch, torch.nn as nn, torch.nn.functional as F
except ImportError:
    sys.exit('clips are ready; the test needs PyTorch')
dev = torch.device(a.device if (a.device == 'cpu' or torch.cuda.is_available()) else 'cpu')


class FallNet3D(nn.Module):  # same as fall_train.py
    def __init__(self):
        super().__init__()
        def blk(i, o, pool):
            return nn.Sequential(nn.Conv3d(i, o, 3, padding=1, bias=False), nn.BatchNorm3d(o), nn.ReLU(True),
                                 nn.Conv3d(o, o, 3, padding=1, bias=False), nn.BatchNorm3d(o), nn.ReLU(True), nn.MaxPool3d(pool))
        self.f = nn.Sequential(blk(2, 24, (1, 2, 2)), blk(24, 48, (2, 2, 2)), blk(48, 96, (2, 2, 2)), blk(96, 160, (2, 2, 2)),
                               nn.AdaptiveAvgPool3d(1), nn.Flatten(), nn.Dropout(0.3), nn.Linear(160, 2))
    def forward(self, x): return self.f(x)


def auroc(s, y):
    y = y.astype(bool); n1, n0 = y.sum(), (~y).sum()
    if not n1 or not n0: return float('nan')
    order = np.argsort(s, kind='mergesort'); r = np.empty(len(s)); r[order] = np.arange(1, len(s) + 1)
    return float((r[y].sum() - n1 * (n1 + 1) / 2) / (n1 * n0))


def metr(s, y, t):
    p = s >= t; tp = int((p & (y == 1)).sum()); fp = int((p & (y == 0)).sum()); fn = int((~p & (y == 1)).sum()); tn = int((~p & (y == 0)).sum())
    pr, rc = tp / max(1, tp + fp), tp / max(1, tp + fn)
    return {'recordings': len(y), 'falls': int(y.sum()), 'f1': 2 * pr * rc / max(1e-9, pr + rc), 'precision': pr, 'recall': rc,
            'specificity': tn / max(1, tn + fp), 'accuracy': (tp + tn) / max(1, len(y)), 'auroc': auroc(s, y), 'tp': tp, 'fp': fp, 'fn': fn, 'tn': tn}


res, per_cls, score_rows = [], [], {}
for w in wins:
    wp = os.path.join(a.runs, tag(w), 'best.pt')
    if not os.path.exists(wp): print('no model', wp); continue
    model = FallNet3D().to(dev)
    try: ck = torch.load(wp, map_location=dev, weights_only=True)
    except TypeError: ck = torch.load(wp, map_location=dev)
    model.load_state_dict(ck['model']); model.eval()
    Z = np.load(os.path.join(a.clips, tag(w) + '.npz')); x = torch.from_numpy(Z['x']); out = []
    with torch.no_grad():
        for i in range(0, len(x), 256): out.append(F.softmax(model((torch.log1p(x[i:i + 256].float()) / 3.0).to(dev)), 1)[:, 1].cpu())
    cs = torch.cat(out).numpy() if out else np.zeros(0)
    y, cls = Z['y'], Z['cls']; s = np.zeros(len(y))                 # recording score = best clip; recordings without clips score 0
    for ri in range(len(y)):
        k = Z['rec'] == ri
        if k.any(): s[ri] = cs[k].max()
    m = metr(s, y, a.thr)
    if a.boot:
        r = np.random.default_rng(0); bs = {k: [] for k in ('f1', 'recall', 'specificity', 'auroc')}
        for _ in range(a.boot):
            idx = r.integers(0, len(y), len(y)); mb = metr(s[idx], y[idx], a.thr)
            for k in bs: bs[k].append(mb[k])
        for k, v in bs.items(): v = np.array(v, float); v = v[~np.isnan(v)]; m[k + '_lo'], m[k + '_hi'] = float(np.percentile(v, 2.5)), float(np.percentile(v, 97.5))
    res.append({'window_ms': w, 'threshold': a.thr, 'clips': len(cs), **{k: (round(v, 4) if isinstance(v, float) else v) for k, v in m.items()}})
    for c in sorted(set(cls.tolist())):
        k = cls == c; per_cls.append({'window_ms': w, 'action': c, 'fall': int('fall' in c.lower()), 'recordings': int(k.sum()),
                                      'called_fall': int((s[k] >= a.thr).sum()), 'rate': round(float((s[k] >= a.thr).mean()), 4), 'mean_score': round(float(s[k].mean()), 4)})
    for ri in range(len(y)): score_rows.setdefault(ri, {'file': Z['files'][ri], 'action': cls[ri], 'fall': int(y[ri])})[f'score_{tag(w)}'] = round(float(s[ri]), 4)


def write(path, rs):
    if not rs: return
    keys = list(dict.fromkeys(k for r in rs for k in r))
    with open(path, 'w', newline='') as f: wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rs)


write(os.path.join(a.results, 'paf_results.csv'), res); write(os.path.join(a.results, 'paf_per_class.csv'), per_cls)
write(os.path.join(a.results, 'paf_scores.csv'), list(score_rows.values()))
print(f'\nPAF zero-shot (simulator models, threshold {a.thr}, one score per recording = best clip)')
print(f'{"window":>7s} {"F1":>6s} {"prec":>6s} {"recall":>6s} {"spec":>6s} {"acc":>6s} {"AUROC":>6s}   AUROC 95% CI')
for r in res:
    ci = f'[{r.get("auroc_lo", float("nan")):.3f}, {r.get("auroc_hi", float("nan")):.3f}]'
    print(f'{tag(r["window_ms"]):>7s} {r["f1"]:6.3f} {r["precision"]:6.3f} {r["recall"]:6.3f} {r["specificity"]:6.3f} {r["accuracy"]:6.3f} {r["auroc"]:6.3f}   {ci}')
print('\ncalled a fall, per PAF action:')
for r in per_cls: print(f'  {tag(r["window_ms"]):>6s}  {r["action"]:18s} {r["called_fall"]:4d} / {r["recordings"]:4d}  ({r["rate"]:.2f})  mean score {r["mean_score"]:.2f}')
print('wrote', ', '.join(os.path.join(a.results, n) for n in ('paf_results.csv', 'paf_per_class.csv', 'paf_scores.csv')))
