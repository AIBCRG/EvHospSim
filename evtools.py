#!/usr/bin/env python3
"""Tools for recordings of the EVK4 hospital robot dog simulator.  Needs numpy.

  python evtools.py info    recordings/<session>
  python evtools.py export  recordings/<session> [--windows 5,10,20,33.33] [--cameras ev_left,ev_right,ev_mono] [--mode label|stream] [--png all|0|N] [--colors green-red|white-blue] [--bg black|white]
  python evtools.py masks   recordings/<session> [--camera ev_left]            # instance/class/depth masks as PNG
  python evtools.py coco    recordings/<session> [--camera ev_left] [--window 10] # COCO-style person boxes for exported event frames
  python evtools.py safety  recordings/<session>                                # event vs RGB detection latency, TTC, near misses
  python evtools.py yolo    recordings --windows 5,10,20,33 --val-seeds 8 --test-seeds 9,10   # YOLO detect + segment datasets per window

export writes event frames accumulated over several windows, each with its labels:
  event_frames/<camera>_<W>ms.npz      (W written with p for the point, e.g. 33p33; stream mode adds _stream) one array per frame, key f000000 ... : uint8 counts [2, H, W] (0 = OFF, 1 = ON, clipped at 255),
                                       plus t_end (seconds) and window_ms
  event_frames/<camera>_<W>ms.jsonl    one line per frame: t_start, t_end, labels (boxes, amodal boxes, 2D joints, people, robot,
                                       safety record for robot cameras), mask_index into gt_<camera>.bin if a mask exists at that time
  event_frames/png/<camera>_<W>ms/NNNNNN.png   the same frames as images: ON events green, OFF events red, black background
  --mode label   (default) windows end exactly at each label frame, so the labels are exact.
  --mode stream  consecutive, non-overlapping windows over the whole clip; labels are linearly interpolated from the two nearest
                 label frames (positions, boxes, joints) and marked "interpolated": true.
"""
import argparse, json, os, sys, zipfile, zlib, struct, io, glob
import numpy as np

EV = np.dtype([('t', '<u4'), ('x', '<u2'), ('y', '<u2')])


def load_meta(d):
    with open(os.path.join(d, 'meta.json')) as f:
        return json.load(f)


def load_frames(d):
    with open(os.path.join(d, 'frames.jsonl')) as f:
        return [json.loads(l) for l in f if l.strip()]


def load_events(d, cam):
    p = os.path.join(d, f'events_{cam}.bin')
    if not os.path.exists(p) or os.path.getsize(p) == 0:
        return np.zeros(0, EV)
    return np.memmap(p, dtype=EV, mode='r')


def accumulate(ev, t0_us, t1_us, W, H, f=1):
    """Counts per polarity for events with t0 <= t < t1 (microseconds), binned by f x f pixels (output W//f x H//f)."""
    a, b = np.searchsorted(ev['t'], [t0_us, t1_us])
    e = ev[a:b]
    out = np.zeros((2, H // f, W // f), np.uint16)
    if len(e):
        y = (e['y'] & 0x7FFF).astype(np.intp) // f
        x = e['x'].astype(np.intp) // f
        p = (e['y'] >> 15).astype(np.intp)
        ok = (y < H // f) & (x < W // f)
        np.add.at(out, (p[ok], y[ok], x[ok]), 1)
    return np.minimum(out, 255).astype(np.uint8), int(b - a)


def write_png(path, img):
    """Minimal PNG writer: img is HxW (gray) or HxWx3 uint8."""
    img = np.ascontiguousarray(img, np.uint8)
    h, w = img.shape[:2]
    ct = 0 if img.ndim == 2 else 2
    raw = b''.join(b'\x00' + img[y].tobytes() for y in range(h))
    chunk = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    with open(path, 'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, ct, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 6)) + chunk(b'IEND', b''))


COLORS = {'green-red': ((0, 255, 0), (255, 0, 0)), 'white-blue': ((255, 255, 255), (64, 126, 201))}


def event_image(c, colors='green-red', bg='black'):
    """2xHxW counts -> RGB image. Default: ON green, OFF red on black; where a pixel has both, the larger count wins."""
    on_c, off_c = COLORS[colors]
    img = np.full(c.shape[1:] + (3,), {'black': (0, 0, 0), 'white': (255, 255, 255), 'gray': (30, 37, 48)}[bg], np.uint8)
    img[(c[0] > 0) & (c[0] > c[1])] = off_c
    img[(c[1] > 0) & (c[1] >= c[0])] = on_c
    return img


def lerp_frame(fa, fb, a):
    """Label frame between fa and fb (a in [0,1]): interpolates positions, joints, boxes; discrete fields from the nearer one."""
    near = fa if a < 0.5 else fb
    out = json.loads(json.dumps(near))
    L = lambda u, v: [x + (y - x) * a for x, y in zip(u, v)]
    pb = {p['id']: p for p in fb['people']}
    for p in out['people']:
        q0 = next((q for q in fa['people'] if q['id'] == p['id']), None); q1 = pb.get(p['id'])
        if q0 and q1:
            p['pos'] = L(q0['pos'], q1['pos']); p['joints'] = L(q0['joints'], q1['joints'])
    for cam, cv in out['cams'].items():
        ca, cb = fa['cams'].get(cam, {}), fb['cams'].get(cam, {})
        for key in ('joints2d', 'amodal_boxes'):
            for pid in list(cv.get(key, {})):
                if pid in ca.get(key, {}) and pid in cb.get(key, {}):
                    cv[key][pid] = L(ca[key][pid], cb[key][pid])
        ba = {b['inst']: b for b in ca.get('boxes', [])}; bb = {b['inst']: b for b in cb.get('boxes', [])}
        for b in cv.get('boxes', []):
            if b['inst'] in ba and b['inst'] in bb:
                b['box'] = L(ba[b['inst']]['box'], bb[b['inst']]['box'])
    out['interpolated'] = True
    return out


def frame_labels(f, cam):
    c = f['cams'].get(cam, {})
    lab = {'boxes': c.get('boxes', []), 'amodal_boxes': c.get('amodal_boxes', {}), 'joints2d': c.get('joints2d', {}), 'camera_pose': c.get('pose'),
           'people': [{k: p[k] for k in ('id', 'role', 'action', 'task', 'room', 'pos', 'vel', 'speed', 'fallen', 'joints') if k in p} for p in f['people']],
           'robots': f['robots'], 'label_frame': f.get('frame'), 'label_t': f['t'], 'mask_index': f.get('mask_index')}
    if f.get('safety') and cam.startswith('ev_') and cam != 'ev_mono':
        lab['safety'] = f['safety']
    if f.get('interpolated'):
        lab['interpolated'] = True
    return lab


def cmd_info(a):
    d = a.session; m = load_meta(d); fr = load_frames(d)
    print(f"session {m['session']}  {m['width']}x{m['height']}  dt {m['dt'] * 1000:.1f} ms  labels {m['label_hz']} Hz  lighting {m['config']['lighting']}")
    for c in m['cameras']:
        ev = load_events(d, c['name'])
        dur = ev['t'][-1] / 1e6 if len(ev) else 0
        print(f"  {c['name']:9s} {'fixed' if c['fixed'] else 'robot'}  {len(ev):>11,d} events  {len(ev) / max(dur, 1e-9) / 1e6:6.2f} Mev/s  hfov {c['hfov_deg']} deg  {c.get('mount', '')}")
    rgb = os.path.join(d, 'rgb_frames.jsonl')
    if os.path.exists(rgb):
        r = [json.loads(l) for l in open(rgb)]
        print(f"  rgb       {len(r)} frames, exposure {min(x['exposure_ms'] for x in r):.2f}-{max(x['exposure_ms'] for x in r):.2f} ms, gain {min(x['gain'] for x in r):.1f}-{max(x['gain'] for x in r):.1f}")
    print(f"  label frames {len(fr)}, masks {sum(1 for f in fr if f.get('mask_index') is not None)}, people {len(fr[0]['people']) if fr else 0}")
    act = os.path.join(d, 'actions.json')
    if os.path.exists(act):
        A = json.load(open(act)); cnt = {}
        for e in A['events']: cnt[e['type']] = cnt.get(e['type'], 0) + 1
        print('  events:', ', '.join(f'{k} {v}' for k, v in sorted(cnt.items())))
        ac = {}
        for iv in A['intervals']: ac[iv['action']] = ac.get(iv['action'], 0) + 1
        print('  action intervals:', ', '.join(f'{k} {v}' for k, v in sorted(ac.items())))


def cmd_export(a):
    d = a.session; m = load_meta(d); fr = load_frames(d); W, H = m['width'], m['height']
    windows = [float(w) for w in a.windows.split(',')]
    cams = [c['name'] for c in m['cameras']] if not a.cameras else a.cameras.split(',')
    out = os.path.join(d, 'event_frames'); os.makedirs(out, exist_ok=True)
    gt_index = {f['mask_index']: f['t'] for f in fr if f.get('mask_index') is not None}
    summary = {'mode': a.mode, 'windows_ms': windows, 'cameras': cams, 'width': W, 'height': H, 'files': []}
    for cam in cams:
        ev = load_events(d, cam)
        for wms in windows:
            wus = int(round(wms * 1000)); tag = f"{cam}_{('%g' % wms).replace('.', 'p')}ms" + ('_stream' if a.mode == 'stream' else '')
            if a.mode == 'label':
                ends = [(round(f['t'] * 1e6), f) for f in fr if f['t'] * 1e6 >= wus]
            else:
                tmax = fr[-1]['t'] * 1e6 if fr else 0; ends = []; t = wus; k = 0
                while t <= tmax:
                    while k + 1 < len(fr) and fr[k + 1]['t'] * 1e6 < t: k += 1
                    fa = fr[k]; fb = fr[min(k + 1, len(fr) - 1)]
                    ta, tb = fa['t'] * 1e6, fb['t'] * 1e6
                    al = 0 if tb <= ta else min(1, max(0, (t - ta) / (tb - ta)))
                    ends.append((t, lerp_frame(fa, fb, al) if fb is not fa else fa)); t += wus
            npz = os.path.join(out, tag + '.npz'); jl = os.path.join(out, tag + '.jsonl')
            tend = []; npng = 0
            with zipfile.ZipFile(npz, 'w', zipfile.ZIP_DEFLATED, compresslevel=4) as zf, open(jl, 'w') as fj:
                for i, (t1, f) in enumerate(ends):
                    cnt, n = accumulate(ev, t1 - wus, t1, W, H)
                    with zf.open(f'f{i:06d}.npy', 'w') as fh:
                        np.lib.format.write_array(fh, cnt, allow_pickle=False)
                    tend.append(t1 / 1e6)
                    rec = {'i': i, 'key': f'f{i:06d}', 't_start': (t1 - wus) / 1e6, 't_end': t1 / 1e6, 'window_ms': wms, 'n_events': n, 'camera': cam}
                    rec.update(frame_labels(f, cam))
                    if a.png == 'all' or (a.png not in ('0', '') and npng < int(a.png)):
                        pd = os.path.join(out, 'png', tag); os.makedirs(pd, exist_ok=True)
                        write_png(os.path.join(pd, f'{i:06d}.png'), event_image(cnt, a.colors, a.bg)); npng += 1
                        rec['png'] = f'png/{tag}/{i:06d}.png'
                    fj.write(json.dumps(rec) + '\n')
                for k, v in (('t_end', np.array(tend)), ('window_ms', np.array(wms))):
                    with zf.open(k + '.npy', 'w') as fh:
                        np.lib.format.write_array(fh, v)
            summary['files'].append({'camera': cam, 'window_ms': wms, 'frames': len(ends), 'npz': os.path.basename(npz), 'labels': os.path.basename(jl)})
            print(f'  {tag}: {len(ends)} frames')
    with open(os.path.join(out, 'index.json'), 'w') as f:
        json.dump(summary, f, indent=1)
    print('wrote', out)


def mask_size(m):
    return m.get('mask_width', m['width']), m.get('mask_height', m['height'])


def read_gt(d, cam, idx, W=None, H=None, meta=None):
    """depth (mm), class, instance arrays of one mask frame. Reads per-frame .bin.gz files, or the older gt_<cam>.bin."""
    meta = meta or load_meta(d); W, H = mask_size(meta)
    p = os.path.join(d, f'gt_{cam}_{idx:06d}.bin.gz')
    N = W * H
    if os.path.exists(p):
        import gzip
        with gzip.open(p, 'rb') as f: b = f.read()
    else:
        old = os.path.join(d, f'gt_{cam}.bin')
        if not os.path.exists(old): return None
        with open(old, 'rb') as f:
            f.seek(idx * N * 4); b = f.read(N * 4)
        if len(b) < N * 4: return None
    depth = np.frombuffer(b, '<u2', N).reshape(H, W)
    cls = np.frombuffer(b, np.uint8, N, N * 2).reshape(H, W)
    inst = np.frombuffer(b, np.uint8, N, N * 3).reshape(H, W)
    return depth, cls, inst


def cmd_masks(a):
    d = a.session; m = load_meta(d); fr = load_frames(d)
    idxs = sorted(f['mask_index'] for f in fr if f.get('mask_index') is not None)
    out = os.path.join(d, 'masks', a.camera); os.makedirs(out, exist_ok=True); n = 0
    for i in idxs:
        g = read_gt(d, a.camera, i, meta=m)
        if g is None: continue
        depth, cls, inst = g
        write_png(os.path.join(out, f'{i:06d}_person_instance.png'), np.where(cls == 1, inst, 0).astype(np.uint8))
        write_png(os.path.join(out, f'{i:06d}_class.png'), cls)
        write_png(os.path.join(out, f'{i:06d}_depth_cm.png'), np.minimum(depth // 10, 255).astype(np.uint8)); n += 1
    print(f'wrote {n} mask frames to {out} (person_instance: 0 background, k = person id + 1)')


def polygons(mask, min_area):
    """Outer contours of a binary mask as lists of (x, y) pixel points (needs opencv-python)."""
    import cv2
    cs, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    out = []
    for c in cs:
        if cv2.contourArea(c) < min_area: continue
        c = cv2.approxPolyDP(c, 0.8, True).reshape(-1, 2)
        if len(c) >= 3: out.append(c)
    return out


def yolo_seg_line(polys):
    """One YOLO-seg instance from several parts: join the parts with zero-width bridges into a single polygon."""
    if len(polys) == 1: return polys[0]
    polys = sorted(polys, key=lambda p: -len(p)); pts = list(polys[0])
    for q in polys[1:]:
        q = list(q); a = min(range(len(pts)), key=lambda i: min(np.hypot(*(pts[i] - p)) for p in q))
        b = min(range(len(q)), key=lambda j: np.hypot(*(pts[a] - q[j])))
        pts = pts[:a + 1] + q[b:] + q[:b + 1] + pts[a:]
    return np.array(pts)


def cmd_yolo(a):
    """YOLO detection and/or segmentation datasets, one per accumulation window, split by session (seed)."""
    sessions = []
    for s in a.sessions:
        if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
        else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
    if not sessions: sys.exit('no recordings found')
    seed_of = lambda d: load_meta(d)['config']['seed']
    val = {int(x) for x in a.val_seeds.split(',') if x}; test = {int(x) for x in a.test_seeds.split(',') if x}
    windows = [float(w) for w in a.windows.split(',')]; tasks = ['detect', 'segment'] if a.task == 'both' else [a.task]
    if 'segment' in tasks:
        try: import cv2  # noqa
        except ImportError: sys.exit('segmentation export needs opencv:  pip install opencv-python')
    root = a.out; stats = {}
    for wms in windows:
        wtag = ('%g' % wms).replace('.', 'p') + 'ms'; wus = int(round(wms * 1000))
        for task in tasks:
            base = os.path.join(root, f'{task}_{wtag}')
            for sp in ('train', 'val', 'test'):
                os.makedirs(os.path.join(base, 'images', sp), exist_ok=True); os.makedirs(os.path.join(base, 'labels', sp), exist_ok=True)
            with open(os.path.join(base, 'data.yaml'), 'w') as f:
                f.write(f"# EVK4 hospital simulator, {a.camera}, {wms:g} ms event frames (ON green, OFF red), {a.imgsz or 'recorded'} px wide, split by seed\npath: {os.path.abspath(base)}\ntrain: images/train\nval: images/val\ntest: images/test\nnames:\n  0: person\n")
        for d in sessions:
            m = load_meta(d); W, H = m['width'], m['height']; MW, MH = mask_size(m); sc = W / MW
            fbin = max(1, W // a.imgsz) if a.imgsz else 1
            if W % fbin: sys.exit(f'--imgsz {a.imgsz} does not divide the recorded width {W}; use {W}, {W // 2} or {W // 4}')
            seed = seed_of(d); sp = 'test' if seed in test else 'val' if seed in val else 'train'
            ev = load_events(d, a.camera); fr = load_frames(d); name0 = os.path.basename(os.path.normpath(d))
            for k, f in enumerate(fr):
                if k % a.every: continue
                t1 = round(f['t'] * 1e6)
                if t1 < wus: continue
                thr = a.min_px * W * H / (1280 * 720); boxes = [b for b in f['cams'].get(a.camera, {}).get('boxes', []) if b['cls'] == 1 and b['pixels'] >= thr]
                g = None
                if 'segment' in tasks and f.get('mask_index') is not None:
                    g = read_gt(d, a.camera, f['mask_index'], meta=m)
                cnt, n = accumulate(ev, t1 - wus, t1, W, H, fbin)
                img = event_image(cnt, a.colors, a.bg); stem = f'{name0}_{k:06d}'; saved = False
                for task in tasks:
                    if task == 'segment' and g is None: continue
                    base = os.path.join(root, f'{task}_{wtag}'); lines = []
                    if task == 'detect':
                        for b in boxes:
                            x0, y0, x1, y1 = [max(0, v) for v in b['box']]; x1 = min(W, x1); y1 = min(H, y1)
                            if x1 - x0 < 2 or y1 - y0 < 2: continue
                            lines.append(f'0 {(x0 + x1) / 2 / W:.6f} {(y0 + y1) / 2 / H:.6f} {(x1 - x0) / W:.6f} {(y1 - y0) / H:.6f}')
                    else:
                        _, cls, inst = g
                        for b in boxes:
                            ps = polygons((cls == 1) & (inst == b['inst']), thr / (sc * sc) * 0.2)
                            if not ps: continue
                            poly = yolo_seg_line(ps) * sc
                            lines.append('0 ' + ' '.join(f'{x / W:.5f} {y / H:.5f}' for x, y in poly))
                    if not lines and not a.keep_empty: continue
                    write_png(os.path.join(base, 'images', sp, stem + '.png'), img) if not a.jpg else _write_jpg(os.path.join(base, 'images', sp, stem + '.jpg'), img)
                    with open(os.path.join(base, 'labels', sp, stem + '.txt'), 'w') as fl: fl.write('\n'.join(lines) + ('\n' if lines else ''))
                    key = (task, wtag, sp); stats[key] = stats.get(key, [0, 0]); stats[key][0] += 1; stats[key][1] += len(lines)
            print(f'  {wms:g} ms  {name0} (seed {seed}) -> {sp}')
    print('\nimages / instances per dataset:')
    for (task, wtag, sp), (ni, nl) in sorted(stats.items()): print(f'  {task}_{wtag:8s} {sp:5s} {ni:7d} images {nl:8d} persons')
    print('wrote', os.path.abspath(root))


def _write_jpg(path, img):
    from PIL import Image
    Image.fromarray(img).save(path, quality=95)


def cmd_coco(a):
    d = a.session; m = load_meta(d)
    tag = f"{a.camera}_{('%g' % a.window).replace('.', 'p')}ms"; jl = os.path.join(d, 'event_frames', tag + '.jsonl')
    if not os.path.exists(jl): sys.exit(f'run "export" first ({jl} missing)')
    images, anns = [], []
    for line in open(jl):
        r = json.loads(line)
        images.append({'id': r['i'], 'file_name': f"{tag}.npz:{r['key']}", 'width': m['width'], 'height': m['height'], 't_end': r['t_end'], 'window_ms': r['window_ms']})
        for b in r['boxes']:
            if b['cls'] != 1: continue
            x0, y0, x1, y1 = b['box']
            anns.append({'id': len(anns) + 1, 'image_id': r['i'], 'category_id': 1, 'bbox': [x0, y0, x1 - x0, y1 - y0], 'area': b['pixels'], 'iscrowd': 0,
                         'person': b['inst'] - 1, 'depth_m': b['depth'], 'disparity_px': b.get('disparity'), 'amodal_bbox': r['amodal_boxes'].get(str(b['inst'] - 1))})
    out = os.path.join(d, 'event_frames', tag + '_coco.json')
    json.dump({'images': images, 'annotations': anns, 'categories': [{'id': 1, 'name': 'person'}]}, open(out, 'w'))
    print(f'wrote {out}: {len(images)} images, {len(anns)} person boxes')


def cmd_safety(a):
    d = a.session; A = json.load(open(os.path.join(d, 'actions.json'))); fr = load_frames(d)
    det = [e for e in A['events'] if e['type'] == 'detection']
    le = np.array([e['latency_event'] for e in det if e['latency_event'] is not None]); lr = np.array([e['latency_rgb'] for e in det if e['latency_rgb'] is not None])
    print(f'detection episodes (left camera): {len(det)}')
    if len(le): print(f'  events: median {np.median(le) * 1000:.1f} ms, 90th pct {np.percentile(le, 90) * 1000:.1f} ms, missed {sum(e["missed_by_event"] for e in det)}')
    if len(lr): print(f'  RGB:    median {np.median(lr) * 1000:.1f} ms, 90th pct {np.percentile(lr, 90) * 1000:.1f} ms, missed {sum(e["missed_by_rgb"] for e in det)}')
    fails = {}
    for e in det:
        for k, v in e.items():
            if k.startswith('rgb_fail_'): fails[k[9:]] = fails.get(k[9:], 0) + v
    if fails: print('  RGB frames where a visible person was not detectable:', ', '.join(f'{k} {v}' for k, v in fails.items()))
    ttc = [p['ttc'] for f in fr if f.get('safety') for p in f['safety']['people'] if p['ttc'] is not None]
    if ttc: print(f'TTC samples {len(ttc)}: min {min(ttc):.2f} s, below 1 s {sum(t < 1 for t in ttc)}, below 2 s {sum(t < 2 for t in ttc)}')
    ve = sum(p['violation_event'] for f in fr if f.get('safety') for p in f['safety']['people']); vr = sum(p['violation_rgb'] for f in fr if f.get('safety') for p in f['safety']['people'])
    print(f'separation violations (person-frames): event reaction time {ve}, RGB reaction time {vr}')
    for t in ('near_miss', 'contact', 'emergency_stop', 'fall', 'delivery', 'guide'):
        n = sum(1 for e in A['events'] if e['type'] == t)
        if n: print(f'{t}: {n}')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = ap.add_subparsers(dest='cmd', required=True)
    p = sp.add_parser('info'); p.add_argument('session')
    p = sp.add_parser('export'); p.add_argument('session'); p.add_argument('--windows', default='5,10,20,33.33'); p.add_argument('--cameras', default=''); p.add_argument('--mode', choices=['label', 'stream'], default='label'); p.add_argument('--png', default='all', help='"all" (default), "0" for none, or a number of PNG frames per camera and window'); p.add_argument('--colors', choices=list(COLORS), default='green-red'); p.add_argument('--bg', choices=['black', 'white', 'gray'], default='black')
    p = sp.add_parser('masks'); p.add_argument('session'); p.add_argument('--camera', default='ev_left')
    p = sp.add_parser('coco'); p.add_argument('session'); p.add_argument('--camera', default='ev_left'); p.add_argument('--window', type=float, default=10)
    p = sp.add_parser('safety'); p.add_argument('session')
    p = sp.add_parser('yolo', help='YOLO detect/segment datasets per accumulation window'); p.add_argument('sessions', nargs='+', help='session folders or the recordings folder')
    p.add_argument('--out', default='yolo_datasets'); p.add_argument('--camera', default='ev_left'); p.add_argument('--windows', default='5,10,20,33')
    p.add_argument('--task', choices=['detect', 'segment', 'both'], default='both'); p.add_argument('--val-seeds', default='8'); p.add_argument('--test-seeds', default='9,10')
    p.add_argument('--every', type=int, default=1, help='use every Nth label frame (2 halves near-duplicate frames)'); p.add_argument('--min-px', type=int, default=400, help='skip persons with fewer visible pixels (at 1280x720)')
    p.add_argument('--imgsz', type=int, default=640, help='image width to save (event counts are binned down from the recorded width; labels are normalised); 0 = recorded size'); p.add_argument('--keep-empty', action='store_true', help='also write frames with no person (YOLO background images)'); p.add_argument('--jpg', action='store_true', help='JPEG instead of PNG images')
    p.add_argument('--colors', choices=list(COLORS), default='green-red'); p.add_argument('--bg', choices=['black', 'white', 'gray'], default='black')
    a = ap.parse_args()
    {'info': cmd_info, 'export': cmd_export, 'masks': cmd_masks, 'coco': cmd_coco, 'safety': cmd_safety, 'yolo': cmd_yolo}[a.cmd](a)


if __name__ == '__main__':
    main()
