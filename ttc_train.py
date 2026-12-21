#!/usr/bin/env python3
"""Train and test time-to-collision (TTC) models on ttc_datasets/, one per accumulation window, plus a geometric baseline.

  python ttc_train.py --windows 5,10,20,33 --epochs 30 --device cuda
  python ttc_train.py --baseline-only                 # only the geometric baseline (no PyTorch needed)

Models
  TTCNet (learned)  a small CNN on the K stacked ON/OFF event crops of a person plus the box geometry; predicts
                    inverse TTC (1/s, 0 = not approaching) and a risk class (safe / warning < 3 s / critical < 1 s).
  looming (baseline) classic expansion-rate TTC from the person's box height in two label frames: 1/TTC = (dh/dt) / h.
                    Uses the ground-truth boxes (an oracle detector and tracker) and ignores the robot's own turning.

Metrics on the test seeds (also split by lighting)
  inv_mae        mean absolute error of 1/TTC (1/s), all samples
  ttc_mae_5s     mean absolute TTC error (s) for samples truly on a collision course within 5 s
  ttc_mre_5s     median relative TTC error for those samples
  risk_acc, risk_f1   accuracy and macro F1 of the three risk classes
  crit_recall, crit_precision   for the critical class (collision < 1 s): missing these is the dangerous error
  auroc_2s       how well the predicted 1/TTC ranks "collision within 2 s" above everything else (1 = perfect)
Every learned model is also tested on the test sets of the other windows (cross-accumulation).

Output: runs_ttc/<W>ms/best.pt, results/ttc_results.csv, results/ttc_by_light.csv, results/ttc_cross_<metric>.csv
"""
import argparse, csv, json, os, sys, time
import numpy as np

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--data', default='ttc_datasets'); ap.add_argument('--windows', default='5,10,20,33')
ap.add_argument('--epochs', type=int, default=30); ap.add_argument('--batch', type=int, default=256); ap.add_argument('--lr', type=float, default=1e-3)
ap.add_argument('--device', default='cuda'); ap.add_argument('--workers', type=int, default=4); ap.add_argument('--seed', type=int, default=0)
ap.add_argument('--risk-weight', type=float, default=0.5, help='weight of the risk-class loss relative to the 1/TTC loss')
ap.add_argument('--baseline-only', action='store_true'); ap.add_argument('--eval-only', action='store_true', help='reuse runs_ttc/<W>ms/best.pt')
ap.add_argument('--runs', default='runs_ttc'); ap.add_argument('--results', default='results')
a = ap.parse_args()
wins = [w.strip() for w in a.windows.split(',') if w.strip()]
tag = lambda w: ('%g' % float(w)).replace('.', 'p') + 'ms'
os.makedirs(a.results, exist_ok=True)

def load(w, split):
    p = os.path.join(a.data, tag(w), split + '.npz')
    if not os.path.exists(p): return None
    return dict(np.load(p, allow_pickle=False))

# ---------- metrics (numpy) ----------
def risk_from_inv(inv):  # thresholds on predicted 1/TTC: > 1 -> TTC < 1 s, > 1/3 -> TTC < 3 s
    return np.where(inv > 1.0, 2, np.where(inv > 1 / 3, 1, 0))

def auroc(score, pos):
    pos = pos.astype(bool); n1, n0 = pos.sum(), (~pos).sum()
    if n1 == 0 or n0 == 0: return float('nan')
    order = np.argsort(score, kind='mergesort'); ranks = np.empty(len(score)); ranks[order] = np.arange(1, len(score) + 1)
    s = score[order]; i = 0  # average ranks of ties
    while i < len(s):
        j = i
        while j + 1 < len(s) and s[j + 1] == s[i]: j += 1
        if j > i: ranks[order[i:j + 1]] = (i + j + 2) / 2
        i = j + 1
    return float((ranks[pos].sum() - n1 * (n1 + 1) / 2) / (n1 * n0))

def metrics(inv_pred, risk_pred, D, mask=None):
    m = np.ones(len(D['ttc']), bool) if mask is None else mask
    if m.sum() == 0: return {}
    inv_t, ttc_t, rk = D['inv_ttc'][m], D['ttc'][m], D['risk'][m]; ip, rp = inv_pred[m], risk_pred[m]
    out = {'n': int(m.sum()), 'inv_mae': float(np.abs(ip - inv_t).mean())}
    c5 = np.isfinite(ttc_t) & (ttc_t < 5)
    if c5.any():
        tp = 1.0 / np.maximum(ip[c5], 0.2)  # predicted TTC, capped at 5 s when the model says "not approaching"
        out['ttc_mae_5s'] = float(np.abs(np.minimum(tp, 5) - ttc_t[c5]).mean()); out['ttc_mre_5s'] = float(np.median(np.abs(np.minimum(tp, 5) - ttc_t[c5]) / np.maximum(ttc_t[c5], 0.1)))
    out['risk_acc'] = float((rp == rk).mean())
    f1 = []
    for c in range(3):
        tp_ = ((rp == c) & (rk == c)).sum(); p = tp_ / max(1, (rp == c).sum()); r = tp_ / max(1, (rk == c).sum())
        f1.append(2 * p * r / max(1e-9, p + r) if (rk == c).any() else np.nan)
        if c == 2: out['crit_recall'] = float(r) if (rk == 2).any() else float('nan'); out['crit_precision'] = float(p) if (rp == 2).any() else float('nan')
    out['risk_f1'] = float(np.nanmean(f1)); out['auroc_2s'] = auroc(ip, np.isfinite(ttc_t) & (ttc_t < 2))
    out['n_critical'] = int((rk == 2).sum()); out['n_warning'] = int((rk == 1).sum())
    return {k: (round(v, 4) if isinstance(v, float) else v) for k, v in out.items()}

rows, light_rows = [], []
def report(method, train_w, test_w, split, inv_pred, risk_pred, D):
    r = {'method': method, 'train_window_ms': train_w, 'test_window_ms': test_w, 'split': split, **metrics(inv_pred, risk_pred, D)}; rows.append(r)
    for L in sorted(set(D['light'].tolist())):
        lr = metrics(inv_pred, risk_pred, D, D['light'] == L)
        if lr: light_rows.append({'method': method, 'train_window_ms': train_w, 'test_window_ms': test_w, 'split': split, 'light': L, **lr})
    print(f"  {method:8s} train {train_w:>4s} test {test_w:>4s} {split:4s}  " + '  '.join(f'{k} {r[k]}' for k in ('inv_mae', 'ttc_mae_5s', 'risk_f1', 'crit_recall', 'auroc_2s') if k in r))

# ---------- geometric baseline ----------
for tw in wins:
    D = load(tw, 'test')
    if D is None: continue
    ok = np.isfinite(D['h_prev']) & (D['dt_prev'] > 0) & (D['h_prev'] > 0)
    inv = np.zeros(len(D['ttc']), np.float32)
    inv[ok] = np.clip((D['h_now'][ok] - D['h_prev'][ok]) / (D['h_prev'][ok] * D['dt_prev'][ok]), 0, 4)
    report('looming', '-', tw, 'test', inv, risk_from_inv(inv), D)
    break  # boxes are the same in every window, so the baseline is computed once

# ---------- learned model ----------
if not a.baseline_only:
    try:
        import torch, torch.nn as nn, torch.nn.functional as F
    except ImportError:
        sys.exit('needs PyTorch (installed with ultralytics), or run with --baseline-only')
    torch.manual_seed(a.seed); np.random.seed(a.seed)
    dev = torch.device(a.device if (a.device == 'cpu' or torch.cuda.is_available()) else 'cpu')

    class TTCNet(nn.Module):
        def __init__(self, cin):
            super().__init__()
            def blk(i, o): return nn.Sequential(nn.Conv2d(i, o, 3, padding=1, bias=False), nn.BatchNorm2d(o), nn.ReLU(True), nn.Conv2d(o, o, 3, padding=1, bias=False), nn.BatchNorm2d(o), nn.ReLU(True), nn.MaxPool2d(2))
            self.f = nn.Sequential(blk(cin, 32), blk(32, 64), blk(64, 128), blk(128, 192), nn.AdaptiveAvgPool2d(1), nn.Flatten())
            self.g = nn.Sequential(nn.Linear(6, 32), nn.ReLU(True))
            self.h = nn.Sequential(nn.Linear(192 + 32, 128), nn.ReLU(True), nn.Dropout(0.2))
            self.inv = nn.Linear(128, 1); self.risk = nn.Linear(128, 3)
        def forward(self, x, g):
            z = self.h(torch.cat([self.f(x), self.g(g)], 1))
            return 4 * torch.sigmoid(self.inv(z)).squeeze(1), self.risk(z)

    def tensors(D):
        x = torch.from_numpy(D['x']); g = torch.from_numpy(D['geom'])
        return x, g, torch.from_numpy(D['inv_ttc']), torch.from_numpy(D['risk'])
    prep = lambda x: torch.log1p(x.float()) / 3.0

    def predict(model, D):
        model.eval(); x, g, _, _ = tensors(D); inv, rk = [], []
        with torch.no_grad():
            for i in range(0, len(x), 1024):
                p_inv, p_rk = model(prep(x[i:i + 1024]).to(dev), g[i:i + 1024].to(dev)); inv.append(p_inv.cpu()); rk.append(p_rk.argmax(1).cpu())
        return torch.cat(inv).numpy(), torch.cat(rk).numpy()

    for w in wins:
        tr, va = load(w, 'train'), load(w, 'val')
        if tr is None or va is None: print(f'missing ttc dataset for {w} ms (run ttc_dataset.py)'); continue
        wp = os.path.join(a.runs, tag(w), 'best.pt'); os.makedirs(os.path.dirname(wp), exist_ok=True)
        model = TTCNet(tr['x'].shape[1]).to(dev)
        if not a.eval_only:
            x, g, inv_t, rk_t = tensors(tr); n = len(x)
            cw = torch.tensor(n / (3 * np.maximum(1, np.bincount(tr['risk'], minlength=3))), dtype=torch.float32, device=dev)  # balance the rare critical class
            opt = torch.optim.AdamW(model.parameters(), lr=a.lr, weight_decay=1e-4); sched = torch.optim.lr_scheduler.OneCycleLR(opt, a.lr, total_steps=a.epochs * ((n + a.batch - 1) // a.batch))
            best, t0 = 1e9, time.time()
            print(f'\n=== TTCNet {w} ms: {n} train / {len(va["ttc"])} val samples ===')
            for ep in range(a.epochs):
                model.train(); perm = torch.randperm(n); tot = 0
                for i in range(0, n, a.batch):
                    idx = perm[i:i + a.batch]; xb, gb = prep(x[idx]), g[idx].clone()
                    flip = torch.rand(len(idx)) < 0.5  # mirror left/right: TTC does not change
                    xb[flip] = xb[flip].flip(-1); gb[flip, 0] = 1 - gb[flip, 0]
                    p_inv, p_rk = model(xb.to(dev), gb.to(dev))
                    loss = F.smooth_l1_loss(p_inv, inv_t[idx].to(dev), beta=0.1) + a.risk_weight * F.cross_entropy(p_rk, rk_t[idx].to(dev), weight=cw)
                    opt.zero_grad(); loss.backward(); opt.step(); sched.step(); tot += loss.item() * len(idx)
                vi, vr = predict(model, va); vm = metrics(vi, vr, va); score = vm['inv_mae'] - 0.5 * vm['risk_f1']
                if score < best: best = score; torch.save(model.state_dict(), wp)
                print(f'  epoch {ep + 1:3d}/{a.epochs}  train loss {tot / n:.4f}  val inv_mae {vm["inv_mae"]:.3f}  risk_f1 {vm["risk_f1"]:.3f}  crit_recall {vm.get("crit_recall", float("nan")):.3f}')
            print(f'  trained in {(time.time() - t0) / 60:.1f} min, best model saved to {wp}')
        if not os.path.exists(wp): continue
        model.load_state_dict(torch.load(wp, map_location=dev))
        for tw in wins:
            D = load(tw, 'test')
            if D is None: continue
            ip, rp = predict(model, D); report('TTCNet', w, tw, 'test', ip, rp, D)

def write(path, rs):
    if not rs: return
    keys = list(dict.fromkeys(k for r in rs for k in r))
    with open(path, 'w', newline='') as f: wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rs)
write(os.path.join(a.results, 'ttc_results.csv'), rows); write(os.path.join(a.results, 'ttc_by_light.csv'), light_rows)
for metric in ('inv_mae', 'risk_f1', 'crit_recall', 'auroc_2s'):
    cell = {(r['train_window_ms'], r['test_window_ms']): r.get(metric) for r in rows if r['method'] == 'TTCNet'}
    if not cell: continue
    with open(os.path.join(a.results, f'ttc_cross_{metric}.csv'), 'w', newline='') as f:
        wr = csv.writer(f); wr.writerow(['train \\ test (ms)'] + wins)
        for w in wins: wr.writerow([w] + [cell.get((w, tw), '') for tw in wins])
print('\nmethod    train  test   inv_mae  ttc_mae_5s  risk_f1  crit_recall  auroc_2s')
for r in rows:
    if r['method'] == 'looming' or r['train_window_ms'] == r['test_window_ms']:
        print(f"{r['method']:8s} {r['train_window_ms']:>6s} {r['test_window_ms']:>5s} " + ' '.join(f"{r.get(k, float('nan')):>10.3f}" for k in ('inv_mae', 'ttc_mae_5s', 'risk_f1', 'crit_recall', 'auroc_2s')))
print('wrote', os.path.join(a.results, 'ttc_results.csv'), '(all cross-window rows), ttc_by_light.csv and ttc_cross_<metric>.csv')
