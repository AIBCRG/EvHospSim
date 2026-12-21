#!/usr/bin/env python3
"""Multi-person tracking benchmark: detector trained per accumulation window + ByteTrack / BoT-SORT, on the test sequences.

  python track_eval.py recordings --windows 5,10,20,33 --trackers bytetrack,botsort --device 0

For every test recording (seeds --test-seeds, default 9,10) and every window W, event frames are made for every label
frame in order (ON green, OFF red, same as the YOLO datasets), the detector runs/detect/train_<W>ms/weights/best.pt
detects people, and the tracker links them over time. Ground truth: the person boxes of the robot's left camera with
their simulator ids. People smaller than --min-px visible pixels are "ignore" regions (neither missed nor false).

Metrics (standard MOT definitions, computed here; no extra packages):
  HOTA   higher-order tracking accuracy (mean over IoU thresholds 0.05-0.95), with DetA (detection) and AssA (association)
  MOTA   1 - (misses + false positives + identity switches) / ground-truth boxes, at IoU 0.5
  IDF1   share of boxes given the right identity over the whole sequence, at IoU 0.5
  IDSW   identity switches;  Frag   track fragmentations
Results are summed over the test sequences and also split by lighting.

Output: results/tracking_results.csv (per window, tracker, lighting), results/tracking/<W>ms_<tracker>/<session>.txt (MOT format)
"""
import argparse, csv, glob, os, sys, time
import numpy as np
from scipy.optimize import linear_sum_assignment

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)

# ---------------------------------------------------------------- metrics
def iou_matrix(a, b):
    """a: [N,4], b: [M,4] boxes x0,y0,x1,y1 -> IoU [N,M]"""
    if len(a) == 0 or len(b) == 0: return np.zeros((len(a), len(b)))
    x0 = np.maximum(a[:, None, 0], b[None, :, 0]); y0 = np.maximum(a[:, None, 1], b[None, :, 1])
    x1 = np.minimum(a[:, None, 2], b[None, :, 2]); y1 = np.minimum(a[:, None, 3], b[None, :, 3])
    inter = np.clip(x1 - x0, 0, None) * np.clip(y1 - y0, 0, None)
    aa = (a[:, 2] - a[:, 0]) * (a[:, 3] - a[:, 1]); ab = (b[:, 2] - b[:, 0]) * (b[:, 3] - b[:, 1])
    return inter / np.maximum(aa[:, None] + ab[None, :] - inter, 1e-9)

ALPHAS = np.arange(0.05, 0.99, 0.05)

def seq_stats(frames):
    """frames: list of (gt_ids, gt_boxes, tr_ids, tr_boxes) per frame (ignored regions already removed).
    Returns summable counts for HOTA, CLEAR MOT and identity metrics."""
    gt_u = sorted({i for f in frames for i in f[0]}); tr_u = sorted({i for f in frames for i in f[2]})
    gi = {g: k for k, g in enumerate(gt_u)}; ti = {t: k for k, t in enumerate(tr_u)}; G, T = len(gt_u), len(tr_u)
    sims = [iou_matrix(np.asarray(f[1], float).reshape(-1, 4), np.asarray(f[3], float).reshape(-1, 4)) for f in frames]
    # ---- HOTA (Luiten et al. 2021), same procedure as TrackEval
    pot = np.zeros((G, T)); gcnt = np.zeros(G); tcnt = np.zeros(T)
    for f, s in zip(frames, sims):
        g = [gi[i] for i in f[0]]; t = [ti[i] for i in f[2]]; gcnt[g] += 1; tcnt[t] += 1
        if len(g) and len(t):
            sj = s / np.maximum(s.sum(0, keepdims=True) + s.sum(1, keepdims=True) - s, 1e-9)
            pot[np.ix_(g, t)] += sj
    gas = pot / np.maximum(gcnt[:, None] + tcnt[None, :] - pot, 1e-9)
    A = len(ALPHAS); TP = np.zeros(A); FN = np.zeros(A); FP = np.zeros(A); LOC = np.zeros(A); mc = np.zeros((A, G, T))
    for f, s in zip(frames, sims):
        g = [gi[i] for i in f[0]]; t = [ti[i] for i in f[2]]
        if not len(g): FP += len(t); continue
        if not len(t): FN += len(g); continue
        r, c = linear_sum_assignment(-(gas[np.ix_(g, t)] * s))
        for k, al in enumerate(ALPHAS):
            ok = s[r, c] >= al - 1e-9; n = ok.sum(); TP[k] += n; FN[k] += len(g) - n; FP[k] += len(t) - n
            if n: LOC[k] += s[r[ok], c[ok]].sum(); mc[k][np.array(g)[r[ok]], np.array(t)[c[ok]]] += 1
    ASS = np.array([(mc[k] * (mc[k] / np.maximum(gcnt[:, None] + tcnt[None, :] - mc[k], 1))).sum() for k in range(A)])  # = AssA * TP
    # ---- CLEAR MOT (IoU 0.5, keep last frame's matches when still valid)
    gt_tot = fp = fn = idsw = frag = 0; last = {}; tracked_prev = {}; gt_seen = set()
    for f, s in zip(frames, sims):
        g, t = list(f[0]), list(f[2]); gt_tot += len(g); match = {}
        sc = np.where(s >= 0.5, s, 0).copy() if s.size else s
        for a_, gid in enumerate(g):  # continuity: previous pair gets priority
            if gid in last and last[gid] in t:
                b_ = t.index(last[gid])
                if s[a_, b_] >= 0.5: sc[a_, b_] += 1000
        if sc.size:
            r, c = linear_sum_assignment(-sc)
            for a_, b_ in zip(r, c):
                if s[a_, b_] >= 0.5: match[g[a_]] = t[b_]
        for gid in g:
            if gid in match:
                if gid in last and last[gid] != match[gid]: idsw += 1
                if gid in gt_seen and not tracked_prev.get(gid, True): frag += 1
                last[gid] = match[gid]; tracked_prev[gid] = True
            else:
                fn += 1; tracked_prev[gid] = False
            gt_seen.add(gid)
        fp += len(t) - len(match)
    # ---- identity metrics (IDF1, Ristani et al. 2016)
    idc = np.zeros((G, T))
    for f, s in zip(frames, sims):
        for a_, gid in enumerate(f[0]):
            for b_, tid in enumerate(f[2]):
                if s[a_, b_] >= 0.5: idc[gi[gid], ti[tid]] += 1
    idtp = 0.0
    if G and T:
        r, c = linear_sum_assignment(-idc); idtp = idc[r, c].sum()
    return {'TP': TP, 'FN': FN, 'FP': FP, 'LOC': LOC, 'ASS': ASS, 'gt': gt_tot, 'tr': float(sum(len(f[2]) for f in frames)),
            'mfn': fn, 'mfp': fp, 'idsw': idsw, 'frag': frag, 'idtp': idtp, 'n_gt_ids': G, 'n_tr_ids': T}

def combine(stats):
    k = ['TP', 'FN', 'FP', 'LOC', 'ASS', 'gt', 'tr', 'mfn', 'mfp', 'idsw', 'frag', 'idtp', 'n_gt_ids', 'n_tr_ids']
    return {x: sum(s[x] for s in stats) for x in k}

def summarise(S):
    TP, FN, FP = S['TP'], S['FN'], S['FP']
    det = TP / np.maximum(TP + FN + FP, 1); ass = S['ASS'] / np.maximum(TP, 1); hota = np.sqrt(det * ass)
    loca = S['LOC'] / np.maximum(TP, 1e-9)
    mota = 1 - (S['mfn'] + S['mfp'] + S['idsw']) / max(1, S['gt'])
    idf1 = 2 * S['idtp'] / max(1e-9, S['gt'] + S['tr'])
    r = {'HOTA': hota.mean(), 'DetA': det.mean(), 'AssA': ass.mean(), 'LocA': loca.mean(), 'MOTA': mota, 'IDF1': idf1,
         'IDSW': int(S['idsw']), 'Frag': int(S['frag']), 'FP': int(S['mfp']), 'FN': int(S['mfn']), 'GT_boxes': int(S['gt']),
         'GT_ids': int(S['n_gt_ids']), 'track_ids': int(S['n_tr_ids'])}
    return {k: (round(float(v), 4) if isinstance(v, (float, np.floating)) else v) for k, v in r.items()}

def drop_ignored(gt_ids, gt_boxes, ig_boxes, tr_ids, tr_boxes):
    """remove tracker boxes that match an ignored (too small) person at IoU >= 0.5"""
    if len(ig_boxes) and len(tr_boxes):
        s = iou_matrix(np.asarray(tr_boxes, float), np.asarray(ig_boxes, float)); r, c = linear_sum_assignment(-s)
        bad = {r_ for r_, c_ in zip(r, c) if s[r_, c_] >= 0.5}
        tr_ids = [t for k, t in enumerate(tr_ids) if k not in bad]; tr_boxes = [b for k, b in enumerate(tr_boxes) if k not in bad]
    return gt_ids, gt_boxes, tr_ids, tr_boxes

# ---------------------------------------------------------------- main
if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('recordings', nargs='+'); ap.add_argument('--windows', default='5,10,20,33')
    ap.add_argument('--trackers', default='bytetrack,botsort', help='Ultralytics tracker configs (bytetrack, botsort)')
    ap.add_argument('--test-seeds', default='9,10'); ap.add_argument('--camera', default='ev_left')
    ap.add_argument('--runs', default='runs', help='folder with runs/detect/train_<W>ms/weights/best.pt')
    ap.add_argument('--imgsz', type=int, default=640); ap.add_argument('--conf', type=float, default=0.1, help='detector confidence passed to the tracker')
    ap.add_argument('--min-px', type=int, default=400, help='people with fewer visible pixels (at 1280x720) are ignore regions'); ap.add_argument('--device', default='0')
    ap.add_argument('--max-frames', type=int, default=0, help='only the first N frames of each sequence (quick test)')
    ap.add_argument('--results', default='results')
    a = ap.parse_args()
    try:
        from ultralytics import YOLO
    except ImportError:
        sys.exit('needs ultralytics:  pip install -U ultralytics')
    from evtools import load_meta, load_frames, load_events, accumulate, event_image

    sessions = []
    for s in a.recordings:
        if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
        else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
    test = {int(x) for x in a.test_seeds.split(',') if x}
    sessions = [d for d in sessions if load_meta(d)['config']['seed'] in test]
    if not sessions: sys.exit(f'no recordings with seeds {sorted(test)}')
    wins = [w.strip() for w in a.windows.split(',') if w.strip()]; trackers = [t.strip() for t in a.trackers.split(',') if t.strip()]
    tag = lambda w: ('%g' % float(w)).replace('.', 'p') + 'ms'
    per = {}  # (w, tracker, light) -> list of seq stats
    for w in wins:
        wp = os.path.join(a.runs, 'detect', f'train_{tag(w)}', 'weights', 'best.pt')
        if not os.path.exists(wp): print('no detector for', w, 'ms at', wp); continue
        wus = int(round(float(w) * 1000))
        for d in sessions:
            m = load_meta(d); W, H = m['width'], m['height']; light = m['config']['lighting']; name = os.path.basename(os.path.normpath(d))
            fbin = max(1, W // a.imgsz); thr = a.min_px * W * H / (1280 * 720)
            fr = load_frames(d); ev = load_events(d, a.camera)
            if a.max_frames: fr = fr[:a.max_frames]
            for trk in trackers:
                model = YOLO(wp); t0 = time.time(); seq = []; lines = []
                for k, f in enumerate(fr):
                    t1 = round(f['t'] * 1e6)
                    boxes = [b for b in f['cams'].get(a.camera, {}).get('boxes', []) if b['cls'] == 1]
                    gt = [b for b in boxes if b['pixels'] >= thr]; ig = [b['box'] for b in boxes if b['pixels'] < thr]
                    if t1 < wus: img = np.zeros((H // fbin, W // fbin, 3), np.uint8)
                    else: img = event_image(accumulate(ev, t1 - wus, t1, W, H, fbin)[0]) if fbin > 1 else event_image(accumulate(ev, t1 - wus, t1, W, H)[0])
                    res = model.track(np.ascontiguousarray(img[..., ::-1]), persist=True, tracker=f'{trk}.yaml', imgsz=a.imgsz, conf=a.conf, device=a.device, verbose=False, classes=[0])[0]
                    tr_ids, tr_boxes = [], []
                    if res.boxes is not None and res.boxes.id is not None:
                        for bid, bb, cf in zip(res.boxes.id.int().tolist(), res.boxes.xyxy.cpu().numpy() * fbin, res.boxes.conf.cpu().numpy()):
                            tr_ids.append(bid); tr_boxes.append(bb.tolist())
                            lines.append(f'{k + 1},{bid},{bb[0]:.1f},{bb[1]:.1f},{bb[2] - bb[0]:.1f},{bb[3] - bb[1]:.1f},{cf:.3f},-1,-1,-1')
                    seq.append(drop_ignored([b['inst'] for b in gt], [b['box'] for b in gt], ig, tr_ids, tr_boxes))
                st = seq_stats(seq); per.setdefault((w, trk, light), []).append(st)
                od = os.path.join(a.results, 'tracking', f'{tag(w)}_{trk}'); os.makedirs(od, exist_ok=True)
                open(os.path.join(od, name + '.txt'), 'w').write('\n'.join(lines) + '\n')
                s = summarise(st)
                print(f'  {w:>4s} ms {trk:9s} {name}: HOTA {s["HOTA"]:.3f}  MOTA {s["MOTA"]:.3f}  IDF1 {s["IDF1"]:.3f}  IDSW {s["IDSW"]}  ({len(fr)} frames, {time.time() - t0:.0f} s)')
    rows = []
    for (w, trk) in dict.fromkeys((k[0], k[1]) for k in per):
        allst = [s for (w2, t2, L), v in per.items() if (w2, t2) == (w, trk) for s in v]
        rows.append({'window_ms': w, 'tracker': trk, 'lighting': 'all', 'sequences': len(allst), **summarise(combine(allst))})
        for L in ('day', 'evening', 'night'):
            v = per.get((w, trk, L))
            if v: rows.append({'window_ms': w, 'tracker': trk, 'lighting': L, 'sequences': len(v), **summarise(combine(v))})
    if rows:
        os.makedirs(a.results, exist_ok=True); out = os.path.join(a.results, 'tracking_results.csv')
        with open(out, 'w', newline='') as f:
            wr = csv.DictWriter(f, fieldnames=list(rows[0])); wr.writeheader(); wr.writerows(rows)
        print(f'\n{"window":>7s} {"tracker":9s} {"light":8s} {"HOTA":>6s} {"DetA":>6s} {"AssA":>6s} {"MOTA":>6s} {"IDF1":>6s} {"IDSW":>5s}')
        for r in rows: print(f'{r["window_ms"]:>5s}ms {r["tracker"]:9s} {r["lighting"]:8s} {r["HOTA"]:6.3f} {r["DetA"]:6.3f} {r["AssA"]:6.3f} {r["MOTA"]:6.3f} {r["IDF1"]:6.3f} {r["IDSW"]:5d}')
        print('wrote', out)
