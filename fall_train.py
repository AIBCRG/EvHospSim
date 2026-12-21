#!/usr/bin/env python3
"""Train and test a temporal fall detector on fall_datasets/ (fixed camera), one model per accumulation window.

  python fall_train.py --windows 5,10,20,33 --epochs 40 --device cuda

Model  FallNet3D: a small 3D CNN over the clip [2 polarities, T steps, S, S] -> fall / no fall.
       Input is log(1 + counts); training uses left-right flips, small shifts and per-clip contrast jitter.
       The best epoch is chosen by F1 on the validation seed.
Tests  every model on the test split of every window (cross-accumulation), split by lighting, and per non-fall action
       (how often bending, sitting down, ... are mistaken for a fall). Thresholds: 0.5, and the one with the best
       validation F1 (reported as *_tuned).

With --robust, training also swaps ON/OFF at random, scales the event counts (x0.33-3) and adds noise events, so the
model does not depend on one sensor's polarity convention or event density (outputs go to runs_fall_robust/, results_robust/).

Output runs_fall/<W>ms/best.pt, results/fall_results.csv, results/fall_by_light.csv, results/fall_confusers.csv,
       results/fall_cross_f1.csv, results/fall_cross_auroc.csv
"""
import argparse, csv, os, sys, time
import numpy as np

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--data', default='fall_datasets'); ap.add_argument('--windows', default='5,10,20,33')
ap.add_argument('--epochs', type=int, default=40); ap.add_argument('--batch', type=int, default=64); ap.add_argument('--lr', type=float, default=1e-3)
ap.add_argument('--device', default='cuda'); ap.add_argument('--seed', type=int, default=0)
ap.add_argument('--report-thr', default='0.5', help="threshold for the light, confuser and cross-window tables: a number (default 0.5, fixed in advance) or 'tuned' (chosen on val)")
ap.add_argument('--boot', type=int, default=1000, help='bootstrap resamples over unique events for 95%% intervals (0 = off)')
ap.add_argument('--robust', action='store_true', help='robustness augmentation for other sensors: random ON/OFF swap, random event-count scaling (x0.33-3) and random noise events; writes runs_fall_robust/ and results_robust/ unless --runs / --results are given')
ap.add_argument('--eval-only', action='store_true'); ap.add_argument('--runs', default='runs_fall'); ap.add_argument('--results', default='results')
a = ap.parse_args()
if a.robust and a.runs == 'runs_fall': a.runs = 'runs_fall_robust'
if a.robust and a.results == 'results': a.results = 'results_robust'
try:
    import torch, torch.nn as nn, torch.nn.functional as F
except ImportError:
    sys.exit('needs PyTorch (installed with ultralytics)')
torch.manual_seed(a.seed); np.random.seed(a.seed)
dev = torch.device(a.device if (a.device == 'cpu' or torch.cuda.is_available()) else 'cpu')
wins = [w.strip() for w in a.windows.split(',') if w.strip()]
tag = lambda w: ('%g' % float(w)).replace('.', 'p') + 'ms'
os.makedirs(a.results, exist_ok=True)

def load(w, sp):
    p = os.path.join(a.data, tag(w), sp + '.npz')
    return dict(np.load(p, allow_pickle=False)) if os.path.exists(p) else None

class FallNet3D(nn.Module):
    def __init__(self):
        super().__init__()
        def blk(i, o, pool):
            return nn.Sequential(nn.Conv3d(i, o, 3, padding=1, bias=False), nn.BatchNorm3d(o), nn.ReLU(True),
                                 nn.Conv3d(o, o, 3, padding=1, bias=False), nn.BatchNorm3d(o), nn.ReLU(True), nn.MaxPool3d(pool))
        self.f = nn.Sequential(blk(2, 24, (1, 2, 2)), blk(24, 48, (2, 2, 2)), blk(48, 96, (2, 2, 2)), blk(96, 160, (2, 2, 2)),
                               nn.AdaptiveAvgPool3d(1), nn.Flatten(), nn.Dropout(0.3), nn.Linear(160, 2))
    def forward(self, x): return self.f(x)

prep = lambda x: torch.log1p(x.float()) / 3.0

def robust_aug(c):
    """c: raw counts [B, 2, T, S, S] (float). Polarity convention, event density and noise differ between sensors."""
    B = len(c); sel = lambda p: (torch.rand(B) < p)
    sw = sel(0.5); c[sw] = c[sw].flip(1)                                                        # ON <-> OFF
    sc = torch.exp(torch.empty(B).uniform_(np.log(0.33), np.log(3.0))); sc[~sel(0.8)] = 1.0
    c = c * sc.view(B, 1, 1, 1, 1)                                                              # event density
    lam = torch.empty(B).uniform_(0, 0.05); lam[~sel(0.8)] = 0.0
    return c + torch.poisson(lam.view(B, 1, 1, 1, 1).expand_as(c).contiguous())                 # background noise events

def augment(x):
    flip = torch.rand(len(x)) < 0.5; x[flip] = x[flip].flip(-1)
    dx, dy = np.random.randint(-4, 5, 2); x = torch.roll(x, shifts=(int(dy), int(dx)), dims=(-2, -1))
    return x * (0.8 + 0.4 * torch.rand(len(x), 1, 1, 1, 1))

def scores(model, D):
    model.eval(); x = torch.from_numpy(D['x']); out = []
    with torch.no_grad():
        for i in range(0, len(x), 256): out.append(F.softmax(model(prep(x[i:i + 256]).to(dev)), 1)[:, 1].cpu())
    return torch.cat(out).numpy()

def auroc(s, y):
    y = y.astype(bool); n1, n0 = y.sum(), (~y).sum()
    if not n1 or not n0: return float('nan')
    order = np.argsort(s, kind='mergesort'); r = np.empty(len(s)); r[order] = np.arange(1, len(s) + 1)
    return float((r[y].sum() - n1 * (n1 + 1) / 2) / (n1 * n0))

def metr(s, y, thr, m=None):
    if m is not None: s, y = s[m], y[m]
    if len(y) == 0: return {}
    p = s >= thr; tp = int((p & (y == 1)).sum()); fp = int((p & (y == 0)).sum()); fn = int((~p & (y == 1)).sum()); tn = int((~p & (y == 0)).sum())
    prec = tp / max(1, tp + fp); rec = tp / max(1, tp + fn)
    return {'n': len(y), 'falls': int(y.sum()), 'acc': (tp + tn) / len(y), 'precision': prec, 'recall': rec, 'specificity': tn / max(1, tn + fp),
            'f1': 2 * prec * rec / max(1e-9, prec + rec), 'auroc': auroc(s, y), 'tp': tp, 'fp': fp, 'fn': fn, 'tn': tn}

def best_thr(s, y):
    """middle of the range of thresholds with the best val F1 (when val is perfect, many thresholds tie; the lowest would add false alarms)"""
    ts = np.linspace(0.05, 0.95, 19); f = np.array([metr(s, y, t)['f1'] for t in ts]); top = ts[f >= f.max() - 1e-9]
    return float(np.round((top.min() + top.max()) / 2 / 0.05) * 0.05)

def boot_ci(s, y, ev, t, n):
    """95% intervals of F1, recall and precision, resampling unique events (all clips of an event together)"""
    if n <= 0 or ev is None or len(y) == 0: return {}
    keys, inv = np.unique(ev, return_inverse=True); groups = [np.flatnonzero(inv == k) for k in range(len(keys))]; r = np.random.default_rng(0); out = {'f1': [], 'recall': [], 'precision': []}
    for _ in range(n):
        idx = np.concatenate([groups[k] for k in r.integers(0, len(groups), len(groups))]); m = metr(s[idx], y[idx], t)
        for k in out: out[k].append(m[k])
    return {f'{k}_{q}': float(np.percentile(v, p)) for k, v in out.items() for q, p in (('lo', 2.5), ('hi', 97.5))}

RT0 = '0.5' if a.report_thr == 'tuned' else f'{float(a.report_thr):g}'
rnd = lambda r: {k: (round(v, 4) if isinstance(v, float) else v) for k, v in r.items()}
rows, light_rows, conf_rows = [], [], []
for w in wins:
    tr, va = load(w, 'train'), load(w, 'val')
    if tr is None or va is None: print(f'missing fall dataset for {w} ms (run fall_dataset.py)'); continue
    wp = os.path.join(a.runs, tag(w), 'best.pt'); os.makedirs(os.path.dirname(wp), exist_ok=True)
    model = FallNet3D().to(dev)
    if not a.eval_only:
        x, y = torch.from_numpy(tr['x']), torch.from_numpy(tr['y']); n = len(y)
        cw = torch.tensor(n / (2 * np.maximum(1, np.bincount(tr['y'], minlength=2))), dtype=torch.float32, device=dev)
        opt = torch.optim.AdamW(model.parameters(), lr=a.lr, weight_decay=1e-3)
        sched = torch.optim.lr_scheduler.OneCycleLR(opt, a.lr, total_steps=a.epochs * ((n + a.batch - 1) // a.batch))
        best, t0 = -1, time.time()
        print(f'\n=== FallNet3D {w} ms: {n} train clips ({int(y.sum())} falls) / {len(va["y"])} val clips ({int(va["y"].sum())} falls) ===')
        for ep in range(a.epochs):
            model.train(); perm = torch.randperm(n); tot = 0
            for i in range(0, n, a.batch):
                idx = perm[i:i + a.batch]; xr = x[idx].float(); xr = robust_aug(xr) if a.robust else xr; xb = augment(prep(xr)).to(dev)
                loss = F.cross_entropy(model(xb), y[idx].to(dev), weight=cw, label_smoothing=0.05)
                opt.zero_grad(); loss.backward(); opt.step(); sched.step(); tot += loss.item() * len(idx)
            sv = scores(model, va); vm = metr(sv, va['y'], best_thr(sv, va['y']))
            if vm['f1'] > best: best = vm['f1']; torch.save({'model': model.state_dict(), 'thr': best_thr(sv, va['y'])}, wp)
            print(f'  epoch {ep + 1:3d}/{a.epochs}  loss {tot / n:.4f}  val F1 {vm["f1"]:.3f}  AUROC {vm["auroc"]:.3f}')
        print(f'  trained in {(time.time() - t0) / 60:.1f} min -> {wp}')
    if not os.path.exists(wp): continue
    try: ck = torch.load(wp, map_location=dev, weights_only=True)
    except TypeError: ck = torch.load(wp, map_location=dev)
    model.load_state_dict(ck['model']); thr = best_thr(scores(model, va), va['y'])  # tuned on val (plateau middle)
    rthr = thr if a.report_thr == 'tuned' else float(a.report_thr)
    for tw in wins:
        D = load(tw, 'test')
        if D is None: continue
        s = scores(model, D); yy = D['y']
        for name, t in ((RT0, float(RT0)), ('tuned', thr)):
            r = {'train_window_ms': w, 'test_window_ms': tw, 'threshold': name, 'thr_value': round(t, 3), **metr(s, yy, t), **boot_ci(s, yy, D.get('event'), t, a.boot)}; rows.append(rnd(r))
        if tw == w:
            rr = next(q for q in rows[::-1] if q['test_window_ms'] == tw and q['threshold'] == ('tuned' if a.report_thr == 'tuned' else RT0))
            print(f'  test {tw} ms: F1 {rr["f1"]:.3f}  precision {rr["precision"]:.3f}  recall {rr["recall"]:.3f}  AUROC {rr["auroc"]:.3f}  (threshold {rthr:.2f}; tuned on val {thr:.2f})')
        for L in sorted(set(D['light'].tolist())):
            light_rows.append(rnd({'train_window_ms': w, 'test_window_ms': tw, 'light': L, **metr(s, yy, rthr, D['light'] == L)}))
        if tw == w:
            for act in sorted(set(D['action'][yy == 0].tolist())):
                mm = (yy == 0) & (D['action'] == act)
                conf_rows.append({'train_window_ms': w, 'action': act, 'clips': int(mm.sum()), 'called_fall': int((s[mm] >= rthr).sum()), 'false_alarm_rate': round(float((s[mm] >= rthr).mean()), 4), 'threshold': round(rthr, 3)})

def write(path, rs):
    if not rs: return
    keys = list(dict.fromkeys(k for r in rs for k in r))
    with open(path, 'w', newline='') as f: wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rs)
write(os.path.join(a.results, 'fall_results.csv'), rows); write(os.path.join(a.results, 'fall_by_light.csv'), light_rows); write(os.path.join(a.results, 'fall_confusers.csv'), conf_rows)
RT = 'tuned' if a.report_thr == 'tuned' else RT0
for metric in ('f1', 'auroc'):
    cell = {(r['train_window_ms'], r['test_window_ms']): r[metric] for r in rows if r['threshold'] == RT}
    if cell:
        with open(os.path.join(a.results, f'fall_cross_{metric}.csv'), 'w', newline='') as f:
            wr = csv.writer(f); wr.writerow(['train \\ test (ms)'] + wins)
            for w in wins: wr.writerow([w] + [cell.get((w, tw), '') for tw in wins])
print(f'\n{"train":>6s} {"test":>5s}  {"F1":>6s} {"prec":>6s} {"recall":>6s} {"spec":>6s} {"AUROC":>6s}   (threshold {RT})')
for r in rows:
    if r['threshold'] == RT: print(f"{r['train_window_ms']:>4s}ms {r['test_window_ms']:>3s}ms  {r['f1']:6.3f} {r['precision']:6.3f} {r['recall']:6.3f} {r['specificity']:6.3f} {r['auroc']:6.3f}")
if conf_rows:
    print('\nfalse alarms by action (each model on its own window):')
    for r in conf_rows: print(f"  {r['train_window_ms']:>4s} ms  {r['action']:15s} {r['called_fall']:4d} / {r['clips']:4d}  ({r['false_alarm_rate']:.2f})")
print('wrote', os.path.join(a.results, 'fall_results.csv'), 'and the other fall_*.csv files')
