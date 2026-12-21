#!/usr/bin/env python3
"""Zero-shot test of the simulator-trained YOLO26n models on real EVK4 event data (detection and segmentation).

  python test_real.py \
      --det-yaml /path/to/real_evk4/event_dataset.yaml \
      --seg-yaml /path/to/real_evk4/event_segmentation_dataset.yaml

  python test_real.py --det-yaml ... --seg-yaml ... --windows 5,10,20,33     # every window's model on the real data

By default it takes the 10 ms models from train_yolo.py (runs/detect/train_10ms/weights/best.pt and
runs/segment/train_10ms/weights/best.pt) and evaluates them on the split named by --split (default val) of each yaml.
The real data has one class (0: human), the simulator one class (0: person); both are class 0, so they are compared directly.

Output: results/real_results.csv  (P, R, mAP50, mAP50-95 for boxes, and masks for segmentation)
        results/real_vis/<task>_<W>ms/  predictions drawn on --vis real images, to look at
"""
import argparse, csv, glob, os, sys

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--det-yaml', default='', help='YOLO data yaml of the real detection set')
ap.add_argument('--seg-yaml', default='', help='YOLO data yaml of the real segmentation set')
ap.add_argument('--split', default='val', help='split of the yaml to test on (your yamls define val)')
ap.add_argument('--windows', default='10', help='which simulator-trained models to test, e.g. 10 or 5,10,20,33')
ap.add_argument('--runs', default='runs', help='folder with runs/<task>/train_<W>ms/weights/best.pt from train_yolo.py')
ap.add_argument('--det-weights', default='', help='use this detection model instead (overrides --windows for detection)')
ap.add_argument('--seg-weights', default='', help='use this segmentation model instead')
ap.add_argument('--coco-baseline', action='store_true', help='also test the plain COCO-pretrained yolo26n / yolo26n-seg (never trained on events; person class only) as a baseline')
ap.add_argument('--imgsz', type=int, default=640); ap.add_argument('--batch', type=int, default=32); ap.add_argument('--device', default='0')
ap.add_argument('--conf', type=float, default=0.001, help='confidence threshold for mAP (0.001 is the standard for evaluation)')
ap.add_argument('--vis', type=int, default=20, help='number of real images to save with predictions drawn (0 = none)')
ap.add_argument('--results', default='results')
a = ap.parse_args()
if not a.det_yaml and not a.seg_yaml: sys.exit('give --det-yaml and/or --seg-yaml')
try:
    import yaml
    from ultralytics import YOLO
except ImportError:
    sys.exit('needs ultralytics:  pip install -U ultralytics')

tag = lambda w: w.replace('.', 'p') + 'ms'
os.makedirs(a.results, exist_ok=True)

def split_images(data_yaml, split):
    d = yaml.safe_load(open(data_yaml)); root = d.get('path', os.path.dirname(os.path.abspath(data_yaml)))
    p = d.get(split); p = p if os.path.isabs(str(p)) else os.path.join(root, str(p))
    fs = sorted(f for e in ('png', 'jpg', 'jpeg', 'bmp') for f in glob.glob(os.path.join(p, '**', '*.' + e), recursive=True))
    return p, fs

jobs = []  # (task, label, weights, yaml)
for task, ymlp, override in (('detect', a.det_yaml, a.det_weights), ('segment', a.seg_yaml, a.seg_weights)):
    if not ymlp: continue
    if not os.path.exists(ymlp): sys.exit(f'yaml not found: {ymlp}')
    if a.coco_baseline: jobs.append((task, 'coco', 'yolo26n-seg.pt' if task == 'segment' else 'yolo26n.pt', ymlp))
    if override: jobs.append((task, 'custom', override, ymlp)); continue
    for w in [x.strip() for x in a.windows.split(',') if x.strip()]:
        wp = os.path.join(a.runs, task, f'train_{tag(w)}', 'weights', 'best.pt')
        if not os.path.exists(wp): print(f'skipping {task} {w} ms: no weights at {wp}'); continue
        jobs.append((task, w, wp, ymlp))
if not jobs: sys.exit('no models found; train them first with train_yolo.py')

rows = []
for task, w, wp, ymlp in jobs:
    imgdir, files = split_images(ymlp, a.split)
    print(f'\n=== {task}: simulator model {w} ms  ->  real {a.split} ({len(files)} images in {imgdir}) ===')
    if not files: print('  no images found, check the yaml'); continue
    model = YOLO(wp)
    extra = {'classes': [0]} if w == 'coco' else {}  # COCO model: keep only its person class (class 0)
    r = model.val(data=ymlp, split=a.split, imgsz=a.imgsz, batch=a.batch, device=a.device, conf=a.conf, plots=True, **extra,
                  project=os.path.abspath(os.path.join(a.results, 'real_eval')), name=f'{task}_{tag(w) if w not in ("custom", "coco") else w}', exist_ok=True)
    row = {'task': task, 'train_window_ms': w, 'weights': wp, 'real_data': ymlp, 'split': a.split, 'images': len(files),
           'box_P': r.box.mp, 'box_R': r.box.mr, 'box_mAP50': r.box.map50, 'box_mAP50_95': r.box.map}
    if task == 'segment':
        row.update({'mask_P': r.seg.mp, 'mask_R': r.seg.mr, 'mask_mAP50': r.seg.map50, 'mask_mAP50_95': r.seg.map})
    row = {k: (round(v, 4) if isinstance(v, float) else v) for k, v in row.items()}; rows.append(row); print(row)
    if a.vis:
        step = max(1, len(files) // a.vis); sample = files[::step][:a.vis]
        model.predict(source=sample, imgsz=a.imgsz, conf=0.25, device=a.device, save=True, verbose=False, **extra,
                      project=os.path.abspath(os.path.join(a.results, 'real_vis')), name=f'{task}_{tag(w) if w not in ("custom", "coco") else w}', exist_ok=True)

if rows:
    keys = list(dict.fromkeys(k for r in rows for k in r))
    out = os.path.join(a.results, 'real_results.csv')
    with open(out, 'w', newline='') as f:
        wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader(); wr.writerows(rows)
    print(f'\n{"task":8s} {"model":>7s} {"box P":>7s} {"box R":>7s} {"box50":>7s} {"box50-95":>9s} {"mask50":>7s} {"mask50-95":>9s}')
    for r in rows:
        print(f"{r['task']:8s} {str(r['train_window_ms']):>7s} {r['box_P']:7.3f} {r['box_R']:7.3f} {r['box_mAP50']:7.3f} {r['box_mAP50_95']:9.3f}"
              + (f" {r['mask_mAP50']:7.3f} {r['mask_mAP50_95']:9.3f}" if 'mask_mAP50' in r else ''))
    print('wrote', out, '; example predictions in', os.path.join(a.results, 'real_vis'))
