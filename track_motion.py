#!/usr/bin/env python3
"""Why do tracks break?  Moving vs still people, re-scored from the tracker outputs that track_eval.py already wrote.

  python track_motion.py recordings --tracking results/tracking

No detector or tracker is run again: it reads results/tracking/<W>ms_<tracker>/<session>.txt (MOT format) and the
labels of the same test recordings (seeds --test-seeds, default 9,10), with the same ignore rule as track_eval.py
(people under --min-px visible pixels).

Every ground-truth person box is put in one of three groups, per label frame:
  moving          the person moves: the fastest of the 18 joints moves >= --still-speed m/s (over --dt s)
                  (walking, but also waving, bending, sitting down ...)
  still_robot_moving   the person is still but the robot (camera) moves or turns: edges still make events
  still_robot_still    person and robot both still: almost no events, the person fades out of the event frame

Outputs
  results/tracking_motion_breakdown.csv   per window x tracker x group: share of boxes, recall (IoU 0.5),
        frames lost, track breaks (Frag) and identity switches that START in that group, per 100 GT boxes of the group
  results/tracking_motion_protocols.csv   HOTA / DetA / AssA / MOTA / IDF1 under three protocols:
        all          every person counts (should equal tracking_results.csv: a check)
        no_static    still_robot_still boxes become ignore regions (what an event camera cannot see)
        moving_only  all still boxes become ignore regions
"""
import argparse, csv, glob, os, sys
import numpy as np
from scipy.optimize import linear_sum_assignment

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from track_eval import iou_matrix, seq_stats, combine, summarise, drop_ignored
from evtools import load_meta, load_frames

GROUPS = ('moving', 'still_robot_moving', 'still_robot_still')


def person_motion(fr, dt):
    """per label frame: {person id: fastest joint speed in m/s over about dt seconds}"""
    t = np.array([f['t'] for f in fr]); out = []
    J = [{p['id']: np.asarray(p.get('joints', []), float).reshape(-1, 3) for p in f['people']} for f in fr]
    for k in range(len(fr)):
        j0 = max(0, int(np.searchsorted(t, t[k] - dt)))
        if j0 == k and k + 1 < len(fr): j0, k1 = k, k + 1   # first frame: look forward
        else: k1 = k
        d = {}
        for pid, a in J[k].items():
            b = J[j0].get(pid); c = J[k1].get(pid) if k1 != k else a
            if b is None or len(a) == 0 or len(b) != len(c) or t[k1] <= t[j0]: d[pid] = 0.0; continue
            d[pid] = float(np.linalg.norm(c - b, axis=1).max() / (t[k1] - t[j0]))
        out.append(d)
    return out


def robot_moving(f, ridx, v_thr, w_thr):
    r = f.get('robots') or []
    if ridx >= len(r): return False
    v = r[ridx].get('vel', [0, 0, 0]); sp = abs(r[ridx].get('speed', 0.0))
    return sp >= v_thr or abs(v[0]) >= v_thr or abs(v[1]) >= v_thr or abs(v[2]) >= w_thr


def read_mot(path, n):
    """MOT lines frame,id,x,y,w,h,conf,... (frame 1 = first label frame) -> per frame (ids, boxes xyxy)"""
    ids = [[] for _ in range(n)]; bxs = [[] for _ in range(n)]
    if os.path.exists(path) and os.path.getsize(path) > 1:
        a = np.loadtxt(path, delimiter=',', ndmin=2)
        for r in a:
            k = int(r[0]) - 1
            if 0 <= k < n: ids[k].append(int(r[1])); bxs[k].append([r[2], r[3], r[2] + r[4], r[3] + r[5]])
    return ids, bxs


def breakdown(frames, groups):
    """CLEAR-style matching at IoU 0.5 (same continuity rule as track_eval) with per-group counts.
    A break (Frag) or identity switch is put in the group the person was in at the first frame after the last good match."""
    C = {g: dict(boxes=0, matched=0, frag=0, idsw=0) for g in GROUPS}
    last = {}; tracked_prev = {}; seen = set(); lost_at = {}
    for (g_ids, g_boxes, t_ids, t_boxes), grp in zip(frames, groups):
        s = iou_matrix(np.asarray(g_boxes, float).reshape(-1, 4), np.asarray(t_boxes, float).reshape(-1, 4)); match = {}
        if s.size:
            sc = np.where(s >= 0.5, s, 0).copy()
            for a_, gid in enumerate(g_ids):
                if gid in last and last[gid] in t_ids:
                    b_ = t_ids.index(last[gid])
                    if s[a_, b_] >= 0.5: sc[a_, b_] += 1000
            r, c = linear_sum_assignment(-sc)
            for a_, b_ in zip(r, c):
                if s[a_, b_] >= 0.5: match[g_ids[a_]] = t_ids[b_]
        for gid in g_ids:
            G = grp[gid]; C[G]['boxes'] += 1
            if gid in match:
                C[G]['matched'] += 1
                start = lost_at.pop(gid, G)          # where the trouble began (or now, for a direct swap)
                if gid in last and last[gid] != match[gid]: C[start]['idsw'] += 1
                if gid in seen and not tracked_prev.get(gid, True): C[start]['frag'] += 1
                last[gid] = match[gid]; tracked_prev[gid] = True
            else:
                if tracked_prev.get(gid, True) and gid not in lost_at: lost_at[gid] = G
                tracked_prev[gid] = False
            seen.add(gid)
    return C


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('recordings', nargs='+'); ap.add_argument('--tracking', default='results/tracking')
    ap.add_argument('--test-seeds', default='9,10'); ap.add_argument('--camera', default='ev_left')
    ap.add_argument('--min-px', type=int, default=400, help='same as track_eval.py')
    ap.add_argument('--still-speed', type=float, default=0.15, help='fastest joint below this (m/s) = person still')
    ap.add_argument('--dt', type=float, default=0.2, help='time over which joint speed is measured (s)')
    ap.add_argument('--robot', type=int, default=0, help='index of the robot that carries the camera')
    ap.add_argument('--robot-speed', type=float, default=0.05, help='robot moving if speed >= this (m/s) ...')
    ap.add_argument('--robot-turn', type=float, default=0.05, help='... or turning >= this (rad/s)')
    ap.add_argument('--results', default='results')
    a = ap.parse_args()

    sessions = []
    for s in a.recordings:
        if os.path.exists(os.path.join(s, 'meta.json')): sessions.append(s)
        else: sessions += sorted(os.path.dirname(p) for p in glob.glob(os.path.join(s, '*', 'meta.json')))
    test = {int(x) for x in a.test_seeds.split(',') if x}
    sessions = [d for d in sessions if load_meta(d)['config']['seed'] in test]
    cfgs = sorted(os.path.basename(p) for p in glob.glob(os.path.join(a.tracking, '*ms_*')) if os.path.isdir(p))
    if not sessions or not cfgs: sys.exit(f'need test recordings (seeds {sorted(test)}) and tracker outputs in {a.tracking}')

    # labels once per session
    lab = {}
    for d in sessions:
        m = load_meta(d); W, H = m['width'], m['height']; thr = a.min_px * W * H / (1280 * 720)
        fr = load_frames(d); mot = person_motion(fr, a.dt); gts, igs, grs = [], [], []
        for f, mv in zip(fr, mot):
            boxes = [b for b in f['cams'].get(a.camera, {}).get('boxes', []) if b['cls'] == 1]
            gt = [b for b in boxes if b['pixels'] >= thr]; rob = robot_moving(f, a.robot, a.robot_speed, a.robot_turn)
            gts.append(gt); igs.append([b['box'] for b in boxes if b['pixels'] < thr])
            grs.append({b['inst']: 'moving' if mv.get(b['inst'] - 1, 0.0) >= a.still_speed else
                        ('still_robot_moving' if rob else 'still_robot_still') for b in gt})
        lab[os.path.basename(os.path.normpath(d))] = (len(fr), gts, igs, grs)
        n = sum(len(g) for g in grs); c = {G: sum(v == G for g in grs for v in g.values()) for G in GROUPS}
        print(f'{os.path.basename(d)}: {n} GT boxes  ' + '  '.join(f'{G} {c[G] / max(n, 1):.1%}' for G in GROUPS))

    bd_rows, pr_rows = [], []
    for cfg in cfgs:
        w, trk = cfg.split('ms_', 1)
        Cs = {G: dict(boxes=0, matched=0, frag=0, idsw=0) for G in GROUPS}; P = {k: [] for k in ('all', 'no_static', 'moving_only')}
        for name, (n, gts, igs, grs) in lab.items():
            p = os.path.join(a.tracking, cfg, name + '.txt')
            if not os.path.exists(p): print('  missing', p); continue
            tids, tbx = read_mot(p, n)
            base = [drop_ignored([b['inst'] for b in g], [b['box'] for b in g], ig, ti, tb) for g, ig, ti, tb in zip(gts, igs, tids, tbx)]
            C = breakdown(base, grs)
            for G in GROUPS:
                for k in Cs[G]: Cs[G][k] += C[G][k]
            for proto, drop in (('all', ()), ('no_static', ('still_robot_still',)), ('moving_only', ('still_robot_moving', 'still_robot_still'))):
                seq = []
                for g, ig, ti, tb, gr in zip(gts, igs, tids, tbx, grs):
                    keep = [b for b in g if gr[b['inst']] not in drop]; ig2 = ig + [b['box'] for b in g if gr[b['inst']] in drop]
                    seq.append(drop_ignored([b['inst'] for b in keep], [b['box'] for b in keep], ig2, ti, tb))
                P[proto].append(seq_stats(seq))
        tot = sum(Cs[G]['boxes'] for G in GROUPS)
        for G in GROUPS:
            c = Cs[G]; nb = max(c['boxes'], 1)
            bd_rows.append({'window_ms': w, 'tracker': trk, 'group': G, 'boxes': c['boxes'], 'share': round(c['boxes'] / max(tot, 1), 4),
                            'recall': round(c['matched'] / nb, 4), 'frag_per100': round(100 * c['frag'] / nb, 3),
                            'idsw_per100': round(100 * c['idsw'] / nb, 3), 'frag': c['frag'], 'idsw': c['idsw']})
        for proto, st in P.items():
            if st: pr_rows.append({'window_ms': w, 'tracker': trk, 'protocol': proto, **summarise(combine(st))})

    os.makedirs(a.results, exist_ok=True)
    for fn, rows in (('tracking_motion_breakdown.csv', bd_rows), ('tracking_motion_protocols.csv', pr_rows)):
        if rows:
            with open(os.path.join(a.results, fn), 'w', newline='') as f:
                wr = csv.DictWriter(f, fieldnames=list(rows[0])); wr.writeheader(); wr.writerows(rows)
    print(f'\n{"window":>6s} {"tracker":9s} {"group":19s} {"share":>6s} {"recall":>6s} {"frag/100":>8s} {"idsw/100":>8s}')
    for r in bd_rows: print(f'{r["window_ms"]:>4s}ms {r["tracker"]:9s} {r["group"]:19s} {r["share"]:6.1%} {r["recall"]:6.3f} {r["frag_per100"]:8.2f} {r["idsw_per100"]:8.2f}')
    print(f'\n{"window":>6s} {"tracker":9s} {"protocol":12s} {"HOTA":>6s} {"DetA":>6s} {"AssA":>6s} {"MOTA":>6s} {"IDF1":>6s} {"IDSW":>5s}')
    for r in pr_rows: print(f'{r["window_ms"]:>4s}ms {r["tracker"]:9s} {r["protocol"]:12s} {r["HOTA"]:6.3f} {r["DetA"]:6.3f} {r["AssA"]:6.3f} {r["MOTA"]:6.3f} {r["IDF1"]:6.3f} {r["IDSW"]:5d}')
    print('wrote', os.path.join(a.results, 'tracking_motion_breakdown.csv'), 'and tracking_motion_protocols.csv')
    print('check: the "all" rows should equal results/tracking_results.csv (lighting = all)')
