#!/usr/bin/env python3
"""Does simulator pre-training reduce the real data needed?  Fall / no-fall on PAF with k real people for training.

  python paf_finetune.py --clips paf_clips --pretrained runs_fall_robust --windows 10,20 --k 1,2,4,8 --repeats 3 --device cuda

Data    the PAF clips that paf_test.py made (paf_clips/<W>ms.npz): every recording scanned with 2 s clips, label = the
        recording's (fall / no fall). PAF has 10 people with 12 recordings each (3 falls, 9 non-falls).
Split   by person. 5 folds: 2 people are the test set, the other 8 are the pool. From the pool, k people (k = 1, 2, 4, 8;
        nested, in a random order per repeat) are the training set. Every person is tested once per repeat; test people
        are never used for training or for any choice.
Methods (same data, same steps, same augmentation for both)
        scratch  FallNet3D with random weights, trained on the k people only
        sim      the simulator model (--pretrained/<W>ms/best.pt) fine-tuned on the same k people
        zeroshot the simulator model with no PAF training (k = 0), for reference
Training  recording-level labels, so multiple-instance learning: a recording's fall score is the highest score of its clips
        (as in paf_test.py), and the loss is on that score. Balanced batches of --batch-recs recordings (half falls),
        --steps steps for every k, AdamW, flips / shifts / contrast jitter.
Metrics per window, method, k and repeat, pooled over the 5 folds (all 120 recordings): AUROC, F1 / recall /
        specificity at 0.5, and recall at 90 % specificity. Summary = mean and SD over repeats.
Output  results/paf_finetune_runs.csv, results/paf_finetune_summary.csv, results/paf_finetune.png, results/paf_finetune_scores.csv
"""
import argparse, csv, os, re, sys, time
import numpy as np

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--clips', default='paf_clips'); ap.add_argument('--pretrained', default='runs_fall', help='folder with <W>ms/best.pt from fall_train.py')
ap.add_argument('--windows', default='10,20'); ap.add_argument('--k', default='1,2,4,8'); ap.add_argument('--repeats', type=int, default=3)
ap.add_argument('--folds', type=int, default=5); ap.add_argument('--steps', type=int, default=300); ap.add_argument('--batch-recs', type=int, default=8)
ap.add_argument('--max-clips', type=int, default=24, help='clips per recording per step (random subset; all clips at test time)')
ap.add_argument('--lr-scratch', type=float, default=1e-3); ap.add_argument('--lr-sim', type=float, default=3e-4)
ap.add_argument('--methods', default='scratch,sim'); ap.add_argument('--thr', type=float, default=0.5)
ap.add_argument('--device', default='cuda'); ap.add_argument('--seed', type=int, default=0); ap.add_argument('--results', default='results')
a = ap.parse_args()
try:
    import torch, torch.nn as nn, torch.nn.functional as F
except ImportError:
    sys.exit('needs PyTorch')
dev = torch.device(a.device if (a.device == 'cpu' or torch.cuda.is_available()) else 'cpu')
wins = [float(w) for w in a.windows.split(',') if w.strip()]; ks = [int(k) for k in a.k.split(',') if k.strip()]
methods = [m.strip() for m in a.methods.split(',') if m.strip()]
tag = lambda w: ('%g' % w).replace('.', 'p') + 'ms'
os.makedirs(a.results, exist_ok=True)
ALIAS = {'miaoshiu': 'miaoshu', 'zhanglimimg': 'zhangliming'}  # spelling slips in the PAF file names


class FallNet3D(nn.Module):  # same as fall_train.py
    def __init__(self):
        super().__init__()
        def blk(i, o, pool):
            return nn.Sequential(nn.Conv3d(i, o, 3, padding=1, bias=False), nn.BatchNorm3d(o), nn.ReLU(True),
                                 nn.Conv3d(o, o, 3, padding=1, bias=False), nn.BatchNorm3d(o), nn.ReLU(True), nn.MaxPool3d(pool))
        self.f = nn.Sequential(blk(2, 24, (1, 2, 2)), blk(24, 48, (2, 2, 2)), blk(48, 96, (2, 2, 2)), blk(96, 160, (2, 2, 2)),
                               nn.AdaptiveAvgPool3d(1), nn.Flatten(), nn.Dropout(0.3), nn.Linear(160, 2))
    def forward(self, x): return self.f(x)


prep = lambda x: torch.log1p(x.float()) / 3.0

def augment(x):  # same as fall_train.py (flip, shift, contrast)
    flip = torch.rand(len(x)) < 0.5; x[flip] = x[flip].flip(-1)
    dx, dy = np.random.randint(-4, 5, 2); x = torch.roll(x, shifts=(int(dy), int(dx)), dims=(-2, -1))
    return x * (0.8 + 0.4 * torch.rand(len(x), 1, 1, 1, 1))

def fall_logit(model, x):  # log-odds of fall per clip
    o = model(x); return o[:, 1] - o[:, 0]

def rec_scores(model, X, clips_of):
    """recording score = sigmoid(max clip logit) = highest clip probability, as in paf_test.py"""
    model.eval(); out = np.zeros(len(clips_of))
    with torch.no_grad():
        for r, idx in enumerate(clips_of):
            if not len(idx): continue
            z = torch.cat([fall_logit(model, prep(X[idx[i:i + 128]]).to(dev)) for i in range(0, len(idx), 128)])
            out[r] = torch.sigmoid(z.max()).item()
    return out

def auroc(s, y):
    y = y.astype(bool); n1, n0 = y.sum(), (~y).sum()
    if not n1 or not n0: return float('nan')
    order = np.argsort(s, kind='mergesort'); rk = np.empty(len(s)); rk[order] = np.arange(1, len(s) + 1)
    return float((rk[y].sum() - n1 * (n1 + 1) / 2) / (n1 * n0))

def metr(s, y, t):
    p = s >= t; tp = int((p & (y == 1)).sum()); fp = int((p & (y == 0)).sum()); fn = int((~p & (y == 1)).sum()); tn = int((~p & (y == 0)).sum())
    pr, rc = tp / max(1, tp + fp), tp / max(1, tp + fn)
    neg = np.sort(s[y == 0]); t90 = neg[int(np.ceil(0.9 * len(neg))) - 1] + 1e-9 if len(neg) else 1.0
    return {'auroc': auroc(s, y), 'f1': 2 * pr * rc / max(1e-9, pr + rc), 'recall': rc, 'specificity': tn / max(1, tn + fp),
            'precision': pr, 'recall_at_spec90': float(((s >= t90) & (y == 1)).sum() / max(1, (y == 1).sum())), 'tp': tp, 'fp': fp, 'fn': fn, 'tn': tn}

def load_pretrained(w):
    p = os.path.join(a.pretrained, tag(w), 'best.pt')
    if not os.path.exists(p): sys.exit(f'no simulator model {p} (run fall_train.py)')
    try: ck = torch.load(p, map_location=dev, weights_only=True)
    except TypeError: ck = torch.load(p, map_location=dev)
    m = FallNet3D().to(dev); m.load_state_dict(ck['model']); return m

def train(model, X, clips_of, y, train_recs, lr, rng):
    pos = [r for r in train_recs if y[r] == 1 and len(clips_of[r])]; neg = [r for r in train_recs if y[r] == 0 and len(clips_of[r])]
    if not pos or not neg: return model
    opt = torch.optim.AdamW(model.parameters(), lr=lr, weight_decay=1e-3)
    sched = torch.optim.lr_scheduler.OneCycleLR(opt, lr, total_steps=a.steps)
    h = a.batch_recs // 2
    for _ in range(a.steps):
        model.train(); recs = list(rng.choice(pos, h)) + list(rng.choice(neg, a.batch_recs - h))
        xs, owner = [], []
        for j, r in enumerate(recs):
            idx = clips_of[r]; idx = rng.choice(idx, min(len(idx), a.max_clips), replace=False); xs.append(X[np.sort(idx)]); owner += [j] * len(idx)
        xb = augment(prep(torch.cat(xs))).to(dev); owner = torch.tensor(owner, device=dev)
        z = fall_logit(model, xb)
        zr = torch.stack([z[owner == j].max() for j in range(len(recs))])                      # MIL: recording logit = best clip
        yr = torch.tensor([float(y[r]) for r in recs], device=dev)
        loss = F.binary_cross_entropy_with_logits(zr, yr)
        opt.zero_grad(); loss.backward(); opt.step(); sched.step()
    return model


runs, score_rows = [], {}
for w in wins:
    p = os.path.join(a.clips, tag(w) + '.npz')
    if not os.path.exists(p): print('no clips', p, '(run paf_test.py first)'); continue
    Z = np.load(p); X = torch.from_numpy(Z['x']); y = Z['y'].astype(int); files = Z['files']; nrec = len(y)
    clips_of = [np.flatnonzero(Z['rec'] == r) for r in range(nrec)]
    subj = []
    for f in files:
        m_ = re.search(r'f[-_]([a-z]+)[-_]\d', os.path.basename(str(f)).lower()); s_ = m_.group(1) if m_ else os.path.basename(str(f))
        subj.append(ALIAS.get(s_, s_))
    subj = np.array(subj); people = sorted(set(subj.tolist()))
    print(f'\n=== {tag(w)}: {nrec} recordings ({y.sum()} falls), {len(X)} clips, {len(people)} people: ' +
          ', '.join(f'{q} {int((subj == q).sum())}' for q in people))
    n_train = a.repeats * a.folds * len(ks) * len(methods)
    print(f'  {n_train} trainings of {a.steps} steps for this window')
    # zero-shot reference
    sz = rec_scores(load_pretrained(w), X, clips_of); m0 = metr(sz, y, a.thr)
    runs.append({'window_ms': w, 'method': 'zeroshot', 'k': 0, 'repeat': 0, **{k: round(v, 4) if isinstance(v, float) else v for k, v in m0.items()}})
    print(f'  zeroshot          AUROC {m0["auroc"]:.3f}  F1 {m0["f1"]:.3f}  recall@spec90 {m0["recall_at_spec90"]:.3f}')
    for rep in range(a.repeats):
        rng = np.random.default_rng([a.seed, rep]); order = [str(q) for q in rng.permutation(people)]
        folds = [order[i::a.folds] for i in range(a.folds)]                                     # 2 test people per fold (10 / 5)
        pooled = {(m, k): np.full(nrec, np.nan) for m in methods for k in ks}
        for fi, test_people in enumerate(folds):
            pool = [q for q in order if q not in test_people]; te = np.flatnonzero(np.isin(subj, test_people))
            for k in ks:
                tr_people = pool[:k]; tr = list(np.flatnonzero(np.isin(subj, tr_people)))
                for meth in methods:
                    torch.manual_seed(1000 * rep + 10 * fi + k); trng = np.random.default_rng([a.seed, rep, fi, k])
                    t0 = time.time()
                    model = train(load_pretrained(w) if meth == 'sim' else FallNet3D().to(dev), X, clips_of, y, tr,
                                  a.lr_sim if meth == 'sim' else a.lr_scratch, trng)
                    s = rec_scores(model, X, [clips_of[r] for r in te]); pooled[(meth, k)][te] = s
                    print(f'  repeat {rep + 1} fold {fi + 1} k={k} {meth:7s} train {tr_people} test {test_people}  ({time.time() - t0:.0f} s)')
        for (meth, k), s in pooled.items():
            mm = metr(s, y, a.thr)
            runs.append({'window_ms': w, 'method': meth, 'k': k, 'repeat': rep, **{q: round(v, 4) if isinstance(v, float) else v for q, v in mm.items()}})
            print(f'  repeat {rep + 1}  k={k} {meth:7s} AUROC {mm["auroc"]:.3f}  F1 {mm["f1"]:.3f}  recall@spec90 {mm["recall_at_spec90"]:.3f}')
            for r in range(nrec):
                d = score_rows.setdefault(r, {'file': files[r], 'person': subj[r], 'fall': int(y[r])}); d[f'zeroshot_{tag(w)}'] = round(float(sz[r]), 4)
                d[f'{meth}_k{k}_rep{rep}_{tag(w)}'] = round(float(s[r]), 4)


def write(path, rs):
    if not rs: return
    keys = list(dict.fromkeys(k for r in rs for k in r))
    with open(path, 'w', newline='') as f: wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rs)

write(os.path.join(a.results, 'paf_finetune_runs.csv'), runs); write(os.path.join(a.results, 'paf_finetune_scores.csv'), list(score_rows.values()))
summ = []
for w in wins:
    for meth in ['zeroshot'] + methods:
        for k in ([0] if meth == 'zeroshot' else ks):
            R = [r for r in runs if r['window_ms'] == w and r['method'] == meth and r['k'] == k]
            if not R: continue
            row = {'window_ms': w, 'method': meth, 'k_people': k, 'repeats': len(R)}
            for q in ('auroc', 'f1', 'recall', 'specificity', 'recall_at_spec90'):
                v = np.array([r[q] for r in R], float); row[q + '_mean'] = round(float(np.nanmean(v)), 4); row[q + '_sd'] = round(float(np.nanstd(v)), 4)
            summ.append(row)
write(os.path.join(a.results, 'paf_finetune_summary.csv'), summ)
print(f'\n{"window":>7s} {"method":9s} {"k":>2s}  {"AUROC":>13s}  {"F1@" + str(a.thr):>13s}  {"recall@spec90":>13s}')
for r in summ:
    print(f'{tag(r["window_ms"]):>7s} {r["method"]:9s} {r["k_people"]:2d}  {r["auroc_mean"]:.3f} ± {r["auroc_sd"]:.3f}  {r["f1_mean"]:.3f} ± {r["f1_sd"]:.3f}  {r["recall_at_spec90_mean"]:.3f} ± {r["recall_at_spec90_sd"]:.3f}')

try:
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    fig, axs = plt.subplots(len(wins), 2, figsize=(9, 3.2 * len(wins)), squeeze=False)
    for i, w in enumerate(wins):
        for j, (q, lab) in enumerate((('auroc', 'AUROC'), ('f1', f'F1 at {a.thr}'))):
            ax = axs[i][j]
            for meth, col in (('scratch', '#7f7f7f'), ('sim', '#1f77b4')):
                R = [r for r in summ if r['window_ms'] == w and r['method'] == meth]
                if R: ax.errorbar([r['k_people'] for r in R], [r[q + '_mean'] for r in R], [r[q + '_sd'] for r in R], marker='o', capsize=3, color=col,
                                  label={'scratch': 'PAF only (from scratch)', 'sim': 'simulator pre-trained + PAF'}[meth])
            z = [r for r in summ if r['window_ms'] == w and r['method'] == 'zeroshot']
            if z: ax.axhline(z[0][q + '_mean'], ls='--', color='#d62728', lw=1, label='simulator only (zero-shot)')
            ax.set_xscale('log', base=2); ax.set_xticks(ks); ax.set_xticklabels(ks); ax.set_xlabel('real people used for training')
            ax.set_ylabel(lab); ax.set_ylim(0, 1.02); ax.set_title(f'{tag(w)}'); ax.grid(alpha=0.3)
            if i == 0 and j == 0: ax.legend(fontsize=8, loc='lower right')
    fig.tight_layout(); fig.savefig(os.path.join(a.results, 'paf_finetune.png'), dpi=150); plt.close(fig)
    print('wrote', os.path.join(a.results, 'paf_finetune.png'))
except ImportError:
    pass
print('wrote', ', '.join(os.path.join(a.results, n) for n in ('paf_finetune_runs.csv', 'paf_finetune_summary.csv', 'paf_finetune_scores.csv')))
