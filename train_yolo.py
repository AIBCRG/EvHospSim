#!/usr/bin/env python3
"""Train, validate and test YOLO26n on the simulated event-frame datasets, one model per accumulation window, for
detection and segmentation separately. Then test every model on the test split of every window (cross-accumulation).

  pip install -U ultralytics
  python train_yolo.py --task detect  --windows 5,10,20,33 --epochs 100 --device 0
  python train_yolo.py --task segment --windows 5,10,20,33 --epochs 100 --device 0
  python train_yolo.py --task detect  --eval-only            # re-test existing weights (e.g. after adding test sets)

Input:  yolo_datasets/<task>_<W>ms/data.yaml   (built by: python evtools.py yolo recordings ...)
Output: runs/<task>/train_<W>ms/weights/best.pt      trained model per window
        results/<task>_results.csv                   one row per (trained window, test window): P, R, mAP50, mAP50-95 (box, and mask for segment)
        results/<task>_cross_<metric>.csv             matrix (box mAP50-95 for detect, mask mAP50-95 for segment): rows = training window, columns = test window

Event frames encode polarity as colour (ON green, OFF red), so colour augmentation (hue, saturation, brightness) is
switched off; geometric augmentation (flip, scale, translate, mosaic) stays on.
"""
import argparse, csv, json, os, sys, time

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--task', choices=['detect', 'segment'], required=True)
ap.add_argument('--windows', default='5,10,20,33', help='accumulation windows in ms (dataset folders <task>_<W>ms)')
ap.add_argument('--data-root', default='yolo_datasets')
ap.add_argument('--model', default='', help='base weights (default yolo26n.pt / yolo26n-seg.pt, COCO-pretrained); a .yaml trains from scratch')
ap.add_argument('--epochs', type=int, default=100); ap.add_argument('--patience', type=int, default=20, help='early stopping after this many epochs without val improvement')
ap.add_argument('--imgsz', type=int, default=640); ap.add_argument('--batch', type=int, default=32)
ap.add_argument('--device', default='0', help='GPU id, e.g. 0, or cpu'); ap.add_argument('--workers', type=int, default=8)
ap.add_argument('--seed', type=int, default=0)
ap.add_argument('--no-cross', action='store_true', help='test each model only on its own window')
ap.add_argument('--eval-only', action='store_true', help='skip training, test existing runs/<task>/train_<W>ms/weights/best.pt')
ap.add_argument('--project', default='runs'); ap.add_argument('--results', default='results')
a = ap.parse_args()

try:
    from ultralytics import YOLO
except ImportError:
    sys.exit('needs ultralytics:  pip install -U ultralytics')

wins = [w.strip() for w in a.windows.split(',') if w.strip()]
tag = lambda w: w.replace('.', 'p') + 'ms'
data_of = lambda w: os.path.abspath(os.path.join(a.data_root, f'{a.task}_{tag(w)}', 'data.yaml'))
for w in wins:
    if not os.path.exists(data_of(w)): sys.exit(f'missing {data_of(w)}; build it with: python evtools.py yolo recordings --windows {a.windows}')
base = a.model or ('yolo26n-seg.pt' if a.task == 'segment' else 'yolo26n.pt')
proj = os.path.abspath(os.path.join(a.project, a.task)); os.makedirs(a.results, exist_ok=True)
NOCOLOR = dict(hsv_h=0.0, hsv_s=0.0, hsv_v=0.0)  # polarity is colour: keep green/red intact

def metrics(r):
    row = {'box_P': r.box.mp, 'box_R': r.box.mr, 'box_mAP50': r.box.map50, 'box_mAP50_95': r.box.map}
    if a.task == 'segment':
        row.update({'mask_P': r.seg.mp, 'mask_R': r.seg.mr, 'mask_mAP50': r.seg.map50, 'mask_mAP50_95': r.seg.map})
    row['ms_per_img'] = sum(r.speed.values()) if getattr(r, 'speed', None) else None
    return {k: (round(v, 4) if isinstance(v, float) else v) for k, v in row.items()}

rows, log = [], {'task': a.task, 'base_model': base, 'args': vars(a), 'train_time_s': {}}
for w in wins:
    name = f'train_{tag(w)}'; best = os.path.join(proj, name, 'weights', 'best.pt')
    if not a.eval_only:
        print(f'\n=== training {a.task} on {w} ms (base {base}) ===')
        t0 = time.time()
        YOLO(base).train(data=data_of(w), epochs=a.epochs, patience=a.patience, imgsz=a.imgsz, batch=a.batch, device=a.device, workers=a.workers,
                         project=proj, name=name, exist_ok=True, seed=a.seed, deterministic=True, plots=True, **NOCOLOR)
        log['train_time_s'][w] = round(time.time() - t0)
    if not os.path.exists(best): print('no weights at', best); continue
    model = YOLO(best)
    for tw in (wins if not a.no_cross else [w]):
        for split in (['val', 'test'] if tw == w else ['test']):
            r = model.val(data=data_of(tw), split=split, imgsz=a.imgsz, batch=a.batch, device=a.device, project=proj, name=f'eval_{tag(w)}_on_{tag(tw)}_{split}', exist_ok=True, plots=(tw == w))
            row = {'task': a.task, 'train_window_ms': w, 'test_window_ms': tw, 'split': split, **metrics(r)}
            rows.append(row); print(row)

if rows:
    keys = list(dict.fromkeys(k for r in rows for k in r))
    out = os.path.join(a.results, f'{a.task}_results.csv')
    with open(out, 'w', newline='') as f:
        wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rows)
    key = 'mask_mAP50_95' if a.task == 'segment' else 'box_mAP50_95'
    test = {(r['train_window_ms'], r['test_window_ms']): r[key] for r in rows if r['split'] == 'test'}
    mat = os.path.join(a.results, f"{a.task}_cross_{key}.csv")
    with open(mat, 'w', newline='') as f:
        wr = csv.writer(f); wr.writerow(['train \\ test (ms)'] + wins)
        for w in wins: wr.writerow([w] + [test.get((w, tw), '') for tw in wins])
    json.dump(log, open(os.path.join(a.results, f'{a.task}_run.json'), 'w'), indent=1)
    print(f'\n{key} on the simulated test split (rows: trained on, columns: tested on)')
    print('train\\test ' + ''.join(f'{tw + " ms":>10s}' for tw in wins))
    for w in wins: print(f'{w + " ms":10s} ' + ''.join(f'{test[(w, tw)]:10.3f}' if (w, tw) in test else f'{"-":>10s}' for tw in wins))
    print('wrote', out, 'and', mat)
