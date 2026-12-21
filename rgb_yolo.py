#!/usr/bin/env python3
"""RGB baseline for the event-vs-RGB comparison: YOLO dataset from the simulator's RGB camera, then YOLO26n training.

  python rgb_yolo.py recordings --val-seeds 8 --test-seeds 9,10 --epochs 30 --device 0

The RGB camera has the same lens and pixels as ev_left (global shutter, auto exposure, motion blur, noise, JPEG), so its
labels are the ev_left person boxes. Everything else follows evtools.py yolo, so the two detectors are trained the same way:
  - the same recordings, the same seed split (train / val / test), the same image width (--imgsz, default 640)
  - the same people: ev_left boxes with at least --min-px visible pixels (default 400, at 1280x720)
  - one image per RGB frame (30 fps = the 30 Hz label rate); labels from the label frame nearest the middle of the
    exposure (an RGB frame shows the scene during its exposure; motion blur is part of the image)
  - frames with nobody are skipped unless --keep-empty (as in evtools.py yolo)
Training: YOLO26n (COCO-pretrained, as the event models), same epochs / batch / seed / image size as train_yolo.py;
standard colour augmentation stays on (it is switched off only for event frames, where colour is polarity).

Output  yolo_datasets/detect_rgb/{images,labels}/{train,val,test}, data.yaml
        runs/detect/train_rgb/weights/best.pt
        results/detect_rgb_results.csv     P, R, mAP50, mAP50-95 on val and test
Steps can be run alone: --build-only, --train-only.
"""
import argparse, csv, glob, json, os, sys, time
import numpy as np

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('recordings', nargs='*', default=['recordings'])
ap.add_argument('--out', default='yolo_datasets'); ap.add_argument('--camera', default='ev_left', help='camera whose boxes label the RGB frames')
ap.add_argument('--val-seeds', default='8'); ap.add_argument('--test-seeds', default='9,10')
ap.add_argument('--min-px', type=int, default=400); ap.add_argument('--imgsz', type=int, default=640); ap.add_argument('--every', type=int, default=1)
ap.add_argument('--keep-empty', action='store_true')
ap.add_argument('--epochs', type=int, default=30); ap.add_argument('--patience', type=int, default=20); ap.add_argument('--batch', type=int, default=32)
ap.add_argument('--device', default='0'); ap.add_argument('--workers', type=int, default=8); ap.add_argument('--seed', type=int, default=0)
ap.add_argument('--model', default='yolo26n.pt'); ap.add_argument('--project', default='runs'); ap.add_argument('--results', default='results')
ap.add_argument('--build-only', action='store_true'); ap.add_argument('--train-only', action='store_true')
a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from evtools import load_meta, load_frames  # noqa: E402
base = os.path.join(a.out, 'detect_rgb')

# ---------------------------------------------------------------- 1. dataset
if not a.train_only:
    import cv2
    sessions = []
    for s in a.recordings:
        if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
        else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
    val = {int(x) for x in a.val_seeds.split(',') if x}; test = {int(x) for x in a.test_seeds.split(',') if x}
    for sp in ('train', 'val', 'test'):
        os.makedirs(os.path.join(base, 'images', sp), exist_ok=True); os.makedirs(os.path.join(base, 'labels', sp), exist_ok=True)
    with open(os.path.join(base, 'data.yaml'), 'w') as f:
        f.write(f"# EVK4 hospital simulator, RGB camera (labels from {a.camera}), {a.imgsz} px wide, split by seed\npath: {os.path.abspath(base)}\n"
                "train: images/train\nval: images/val\ntest: images/test\nnames:\n  0: person\n")
    stats = {}; skipped = []
    for d in sessions:
        jl = os.path.join(d, 'rgb_frames.jsonl'); name0 = os.path.basename(os.path.normpath(d))
        if not os.path.exists(jl): skipped.append(name0); continue
        m = load_meta(d); W, H = m['width'], m['height']; seed = m['config']['seed']
        sp = 'test' if seed in test else 'val' if seed in val else 'train'
        fr = load_frames(d); ft = np.array([f['t'] for f in fr]); thr = a.min_px * W * H / (1280 * 720)
        rg = [json.loads(l) for l in open(jl) if l.strip()]; n_img = n_box = n_missing = 0
        w_out = a.imgsz or W; h_out = int(round(H * w_out / W))
        for i, r in enumerate(rg):
            if i % a.every: continue
            p = os.path.join(d, r['file'])
            if not os.path.exists(p): n_missing += 1; continue
            tm = (r['t_start'] + r['t_end']) / 2; k = int(np.argmin(np.abs(ft - tm)))
            lines = []
            for b in fr[k]['cams'].get(a.camera, {}).get('boxes', []):
                if b['cls'] != 1 or b['pixels'] < thr: continue
                x0, y0, x1, y1 = [max(0, v) for v in b['box']]; x1 = min(W, x1); y1 = min(H, y1)
                if x1 - x0 < 2 or y1 - y0 < 2: continue
                lines.append(f'0 {(x0 + x1) / 2 / W:.6f} {(y0 + y1) / 2 / H:.6f} {(x1 - x0) / W:.6f} {(y1 - y0) / H:.6f}')
            if not lines and not a.keep_empty: continue
            img = cv2.imread(p)
            if img is None: n_missing += 1; continue
            if img.shape[1] != w_out: img = cv2.resize(img, (w_out, h_out), interpolation=cv2.INTER_AREA)
            stem = f'{name0}_rgb{i:06d}'
            cv2.imwrite(os.path.join(base, 'images', sp, stem + '.jpg'), img, [cv2.IMWRITE_JPEG_QUALITY, 95])
            with open(os.path.join(base, 'labels', sp, stem + '.txt'), 'w') as fl: fl.write('\n'.join(lines) + ('\n' if lines else ''))
            n_img += 1; n_box += len(lines)
        stats[sp] = [stats.get(sp, [0, 0])[0] + n_img, stats.get(sp, [0, 0])[1] + n_box]
        print(f'  {name0} (seed {seed}) -> {sp}: {n_img} images, {n_box} persons' + (f', {n_missing} RGB files missing' if n_missing else ''))
    if skipped: print('  no rgb_frames.jsonl (skipped):', ', '.join(skipped))
    for sp, (ni, nl) in sorted(stats.items()): print(f'  detect_rgb {sp:5s} {ni:7d} images {nl:8d} persons')
    if not stats: sys.exit('no RGB frames found: were the recordings made with --no-rgb, or the RGB images deleted?')

# ---------------------------------------------------------------- 2. training and test
if not a.build_only:
    try:
        from ultralytics import YOLO
    except ImportError:
        sys.exit('needs ultralytics:  pip install -U ultralytics')
    data = os.path.abspath(os.path.join(base, 'data.yaml')); proj = os.path.abspath(os.path.join(a.project, 'detect'))
    t0 = time.time()
    YOLO(a.model).train(data=data, epochs=a.epochs, patience=a.patience, imgsz=a.imgsz, batch=a.batch, device=a.device, workers=a.workers,
                        project=proj, name='train_rgb', exist_ok=True, seed=a.seed, deterministic=True, plots=True)
    best = os.path.join(proj, 'train_rgb', 'weights', 'best.pt'); model = YOLO(best); rows = []
    for split in ('val', 'test'):
        r = model.val(data=data, split=split, imgsz=a.imgsz, batch=a.batch, device=a.device, project=proj, name=f'eval_rgb_{split}', exist_ok=True)
        rows.append({'model': 'rgb', 'split': split, 'box_P': round(r.box.mp, 4), 'box_R': round(r.box.mr, 4), 'box_mAP50': round(r.box.map50, 4),
                     'box_mAP50_95': round(r.box.map, 4), 'train_time_s': round(time.time() - t0)})
        print(rows[-1])
    os.makedirs(a.results, exist_ok=True)
    with open(os.path.join(a.results, 'detect_rgb_results.csv'), 'w', newline='') as f:
        wr = csv.DictWriter(f, fieldnames=list(rows[0])); wr.writeheader(); wr.writerows(rows)
    print('model:', best)
