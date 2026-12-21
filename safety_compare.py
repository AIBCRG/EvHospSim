#!/usr/bin/env python3
"""Event vs RGB person detection for robot safety, with trained detectors, on the test recordings.

  python safety_compare.py recordings --windows 10,33 --test-seeds 9,10 --device 0

Detectors (YOLO26n, trained on the same seeds and the same people)
  event <W> ms   runs/detect/train_<W>ms/weights/best.pt   (train_yolo.py), on ev_left event frames made exactly as in
                 evtools.py yolo (window ending at each 30 Hz label frame, binned to --imgsz, ON green / OFF red)
  rgb            runs/detect/train_rgb/weights/best.pt      (rgb_yolo.py), on every RGB frame (same lens as ev_left)
Ground truth   ev_left person boxes with >= --min-px visible pixels (smaller ones are ignore regions: a detection there is
               neither a hit nor a false alarm). Event frame -> its label frame; RGB frame -> label frame nearest mid-exposure.
               A detection is a hit at IoU >= --iou.
Timing         an event frame's result is available at the end of its window; an RGB frame's at t_available (exposure +
               readout, from rgb_frames.jsonl). --proc-ms is added to both (same network, same processing time).
Safety         the safety record of each label frame gives each person's distance, time to collision (TTC) and image speed.

Output (results/)
  safety_detection.csv   per sensor and lighting: recall, precision, F1; recall of people that are CLOSE (distance <
                         --close-m), CRITICAL (TTC < --ttc-s), and by image speed (slow / medium / fast: motion blur)
  safety_latency.csv     per sensor and lighting, over the detection episodes of actions.json (each time a person becomes
                         visible to ev_left): share detected, delay from becoming visible to the first hit (median, 90th
                         percentile), missed episodes, and the TTC and distance left at the first hit (warning margin)
  safety_episodes.csv    one row per episode and sensor
"""
import argparse, csv, glob, json, os, sys
import numpy as np

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('recordings', nargs='*', default=['recordings'])
ap.add_argument('--windows', default='10,33'); ap.add_argument('--test-seeds', default='9,10'); ap.add_argument('--camera', default='ev_left')
ap.add_argument('--runs', default='runs'); ap.add_argument('--rgb-weights', default='', help='default runs/detect/train_rgb/weights/best.pt')
ap.add_argument('--imgsz', type=int, default=640); ap.add_argument('--conf', type=float, default=0.25); ap.add_argument('--iou', type=float, default=0.5)
ap.add_argument('--min-px', type=int, default=400); ap.add_argument('--close-m', type=float, default=2.0); ap.add_argument('--ttc-s', type=float, default=2.0)
ap.add_argument('--speed-bins', default='100,300', help='image speed (px/s at the recorded size) between slow / medium / fast')
ap.add_argument('--proc-ms', type=float, default=30.0); ap.add_argument('--max-delay', type=float, default=3.0, help='an episode counts as missed if no hit within this many seconds')
ap.add_argument('--device', default='0'); ap.add_argument('--batch', type=int, default=64); ap.add_argument('--results', default='results')
a = ap.parse_args()
try:
    import cv2
    from ultralytics import YOLO
except ImportError:
    sys.exit('needs ultralytics and opencv-python')
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from evtools import load_meta, load_frames, load_events, accumulate, event_image  # noqa: E402

wins = [float(w) for w in a.windows.split(',') if w.strip()]; test = {int(s) for s in a.test_seeds.split(',') if s}
tag = lambda w: ('%g' % w).replace('.', 'p') + 'ms'
sb = [float(x) for x in a.speed_bins.split(',')]
spd_name = lambda v: 'slow' if v < sb[0] else 'medium' if v < sb[1] else 'fast'
models = {}
for w in wins:
    p = os.path.join(a.runs, 'detect', f'train_{tag(w)}', 'weights', 'best.pt')
    if os.path.exists(p): models[f'event_{tag(w)}'] = YOLO(p)
    else: print('no event model', p)
rp = a.rgb_weights or os.path.join(a.runs, 'detect', 'train_rgb', 'weights', 'best.pt')
if os.path.exists(rp): models['rgb'] = YOLO(rp)
else: print('no RGB model', rp, '(run rgb_yolo.py)')
if not models: sys.exit('no models')


def iou(b, B):
    if not len(B): return np.zeros(0)
    B = np.asarray(B, float); x0 = np.maximum(b[0], B[:, 0]); y0 = np.maximum(b[1], B[:, 1]); x1 = np.minimum(b[2], B[:, 2]); y1 = np.minimum(b[3], B[:, 3])
    inter = np.clip(x1 - x0, 0, None) * np.clip(y1 - y0, 0, None)
    return inter / ((b[2] - b[0]) * (b[3] - b[1]) + (B[:, 2] - B[:, 0]) * (B[:, 3] - B[:, 1]) - inter + 1e-9)


def match(gt, ign, det):
    """greedy IoU matching; returns {person id: True/False}, number of false alarms"""
    det = sorted(det, key=lambda d: -d[4]); used = set(); hit = {pid: False for pid, _ in gt}; fp = 0
    for d in det:
        best, bj = a.iou, None
        for j, (pid, b) in enumerate(gt):
            if j in used: continue
            v = iou(d[:4], [b])[0]
            if v >= best: best, bj = v, j
        if bj is not None: used.add(bj); hit[gt[bj][0]] = True
        elif not (len(ign) and iou(d[:4], ign).max() >= a.iou): fp += 1
    return hit, fp


def predict(model, imgs, scale):
    out = []
    for r in model.predict(imgs, imgsz=a.imgsz, conf=a.conf, device=a.device, verbose=False):
        b = r.boxes; xy = b.xyxy.cpu().numpy() * scale; c = b.conf.cpu().numpy(); k = b.cls.cpu().numpy() == 0
        out.append([list(x) + [float(sc)] for x, sc in zip(xy[k], c[k])])
    return out


sessions = []
for s in a.recordings:
    if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
    else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
sessions = [d for d in sessions if load_meta(d)['config']['seed'] in test]
if not sessions: sys.exit(f'no test recordings (seeds {sorted(test)})')

pf = []      # person-frame rows: sensor, light, session, t_avail, person, hit, close, critical, speed, distance, ttc
fa = {}      # (sensor, light) -> [false alarms, frames]
episodes = []
for d in sessions:
    m = load_meta(d); W, H = m['width'], m['height']; light = m['config']['lighting']; name = os.path.basename(os.path.normpath(d))
    fr = load_frames(d); ft = np.array([f['t'] for f in fr]); thr = a.min_px * W * H / (1280 * 720)
    fbin = max(1, W // a.imgsz) if a.imgsz else 1

    def gt_of(f):
        bs = [b for b in f['cams'].get(a.camera, {}).get('boxes', []) if b['cls'] == 1]
        return [(b['inst'] - 1, b['box']) for b in bs if b['pixels'] >= thr], [b['box'] for b in bs if b['pixels'] < thr]

    def safety_of(f):
        return {p['id']: p for p in (f.get('safety') or {}).get('people', [])}

    jobs = []  # (sensor, items = [(label frame index, available time, image source)], image loader, box scale)
    ev = load_events(d, a.camera)
    for w in wins:
        key = f'event_{tag(w)}'
        if key not in models: continue
        wus = int(round(w * 1000))
        load = lambda t1, wus=wus: np.ascontiguousarray(event_image(accumulate(ev, t1 - wus, t1, W, H, fbin)[0])[..., ::-1])  # BGR, as cv2 reads the training PNGs
        jobs.append((key, [(k, f['t'] + a.proc_ms / 1000, round(f['t'] * 1e6)) for k, f in enumerate(fr) if round(f['t'] * 1e6) >= wus], load, fbin))
    jl = os.path.join(d, 'rgb_frames.jsonl')
    if 'rgb' in models and os.path.exists(jl):
        rg = [json.loads(l) for l in open(jl) if l.strip()]
        def load_rgb(path):
            img = cv2.imread(path)
            if img is None: return np.zeros((int(round(H * a.imgsz / W)), a.imgsz, 3), np.uint8)
            return cv2.resize(img, (a.imgsz, int(round(img.shape[0] * a.imgsz / img.shape[1]))), interpolation=cv2.INTER_AREA) if a.imgsz and img.shape[1] != a.imgsz else img
        items = [(int(np.argmin(np.abs(ft - (r['t_start'] + r['t_end']) / 2))), r['t_available'] + a.proc_ms / 1000, os.path.join(d, r['file'])) for r in rg]
        jobs.append(('rgb', items, load_rgb, W / (a.imgsz or W)))
    elif 'rgb' in models: print(f'  {name}: no RGB frames')

    hits_t = {}  # (sensor, person) -> times of hits
    for sensor, items, load, scale in jobs:
        F = fa.setdefault((sensor, light), [0, 0])
        for i in range(0, len(items), a.batch):
            chunk = items[i:i + a.batch]; dets = predict(models[sensor], [load(src) for _, _, src in chunk], scale)
            for (k, tav, _), det in zip(chunk, dets):
                gt, ign = gt_of(fr[k]); hit, fp = match(gt, ign, det); F[0] += fp; F[1] += 1; S = safety_of(fr[k])
                for pid, h in hit.items():
                    s = S.get(pid, {}); dist = s.get('distance'); ttc = s.get('ttc')
                    pf.append((sensor, light, name, tav, pid, h, dist is not None and dist < a.close_m, ttc is not None and ttc < a.ttc_s,
                               spd_name(s.get('image_speed_px_s') or 0), dist, ttc))
                    if h: hits_t.setdefault((sensor, pid), []).append((tav, k))
        print(f'  {name} ({light}) {sensor}: {len(items)} frames')
    # detection episodes: each time a person becomes visible to the camera
    A = json.load(open(os.path.join(d, 'actions.json')))
    for e in A['events']:
        if e['type'] != 'detection' or e.get('camera') != a.camera: continue
        tv = e['t_visible']; tend = min(e.get('last', tv + a.max_delay), tv + a.max_delay)
        for sensor, *_ in jobs:
            hs = [(t, k) for t, k in hits_t.get((sensor, e['person']), []) if tv <= t <= tend + a.proc_ms / 1000 + 0.1]
            row = {'session': name, 'light': light, 'sensor': sensor, 'person': e['person'], 't_visible': tv, 'distance_at_visible': e.get('distance_at_visible'),
                   'ttc_at_visible': e.get('ttc_at_visible'), 'detected': bool(hs)}
            if hs:
                t, k = hs[0]; s = safety_of(fr[k]).get(e['person'], {})
                row.update({'delay_ms': round((t - tv) * 1000, 1), 'ttc_at_hit': s.get('ttc'), 'distance_at_hit': s.get('distance')})
            episodes.append(row)


def write(path, rows):
    if not rows: return
    keys = list(dict.fromkeys(k for r in rows for k in r))
    with open(path, 'w', newline='') as f: wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rows)


os.makedirs(a.results, exist_ok=True)
P = np.array(pf, dtype=object); det_rows, lat_rows = [], []
sensors = list(models); lights = sorted({r[1] for r in pf}) + ['all']
for sensor in sensors:
    for L in lights:
        sel = (P[:, 0] == sensor) & ((P[:, 1] == L) if L != 'all' else True)
        if not sel.any(): continue
        h = P[sel, 5].astype(bool); fp = sum(v[0] for (s, l), v in fa.items() if s == sensor and (L == 'all' or l == L))
        rec = h.mean(); prec = h.sum() / max(1, h.sum() + fp)
        row = {'sensor': sensor, 'light': L, 'person_frames': int(sel.sum()), 'recall': round(rec, 4), 'precision': round(prec, 4),
               'f1': round(2 * rec * prec / max(1e-9, rec + prec), 4), 'false_alarms': fp}
        for nm, col in (('close', 6), ('critical', 7)):
            s2 = sel & P[:, col].astype(bool); row[f'recall_{nm}'] = round(P[s2, 5].astype(bool).mean(), 4) if s2.any() else None; row[f'n_{nm}'] = int(s2.sum())
        for sp_ in ('slow', 'medium', 'fast'):
            s2 = sel & (P[:, 8] == sp_); row[f'recall_{sp_}'] = round(P[s2, 5].astype(bool).mean(), 4) if s2.any() else None; row[f'n_{sp_}'] = int(s2.sum())
        det_rows.append(row)
        E = [e for e in episodes if e['sensor'] == sensor and (L == 'all' or e['light'] == L)]
        if E:
            dl = np.array([e['delay_ms'] for e in E if e['detected']]); tt = np.array([e['ttc_at_hit'] for e in E if e['detected'] and e.get('ttc_at_hit') is not None])
            dd = np.array([e['distance_at_hit'] for e in E if e['detected'] and e.get('distance_at_hit') is not None])
            lat_rows.append({'sensor': sensor, 'light': L, 'episodes': len(E), 'detected': int(sum(e['detected'] for e in E)), 'missed': int(sum(not e['detected'] for e in E)),
                             'detected_share': round(np.mean([e['detected'] for e in E]), 4),
                             'delay_median_ms': round(float(np.median(dl)), 1) if len(dl) else None, 'delay_p90_ms': round(float(np.percentile(dl, 90)), 1) if len(dl) else None,
                             'ttc_at_first_hit_median_s': round(float(np.median(tt)), 2) if len(tt) else None, 'distance_at_first_hit_median_m': round(float(np.median(dd)), 2) if len(dd) else None})
write(os.path.join(a.results, 'safety_detection.csv'), det_rows); write(os.path.join(a.results, 'safety_latency.csv'), lat_rows)
write(os.path.join(a.results, 'safety_episodes.csv'), episodes)
print(f'\n{"sensor":12s} {"light":8s} {"recall":>6s} {"prec":>6s} {"close":>6s} {"crit":>6s} {"slow":>6s} {"med":>6s} {"fast":>6s}')
f_ = lambda v: f'{v:6.3f}' if isinstance(v, float) else f'{"-":>6s}'
for r in det_rows: print(f'{r["sensor"]:12s} {r["light"]:8s} {f_(r["recall"])} {f_(r["precision"])} {f_(r["recall_close"])} {f_(r["recall_critical"])} {f_(r["recall_slow"])} {f_(r["recall_medium"])} {f_(r["recall_fast"])}')
print(f'\n{"sensor":12s} {"light":8s} {"episodes":>8s} {"missed":>6s} {"delay med":>9s} {"p90":>7s} {"TTC left":>8s}')
for r in lat_rows: print(f'{r["sensor"]:12s} {r["light"]:8s} {r["episodes"]:8d} {r["missed"]:6d} {str(r["delay_median_ms"]):>9s} {str(r["delay_p90_ms"]):>7s} {str(r["ttc_at_first_hit_median_s"]):>8s}')
print('wrote', ', '.join(os.path.join(a.results, n) for n in ('safety_detection.csv', 'safety_latency.csv', 'safety_episodes.csv')))
