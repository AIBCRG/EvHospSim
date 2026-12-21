#!/usr/bin/env python3
"""Record the dataset with several workers in parallel (one record.py per seed), then build the YOLO datasets once.

  python record_parallel.py --workers 8 --seeds 1-10 --lights day,evening,night --duration 120 --label-hz 30

Each worker runs record.py for one seed (all lighting conditions) on its own port and writes to the shared recordings/
folder; logs go to logs/seed<N>.log. A status line shows finished clips and each worker's speed. When every seed is done,
yolo_datasets/ is built (evtools.py yolo). Ctrl+C stops all workers. Any other option is passed on to record.py,
e.g. --no-safety, --nurses 3, --res 2.
"""
import argparse, os, re, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--workers', type=int, default=0, help='parallel workers (default: half the CPU cores, at most 10)')
ap.add_argument('--seeds', default='1-10', help='e.g. 1-10 or 1,2,5 or 11-15')
ap.add_argument('--lights', default='day,evening,night')
ap.add_argument('--duration', type=float, default=120)
ap.add_argument('--label-hz', default='30')
ap.add_argument('--base-port', type=int, default=8100)
ap.add_argument('--windows', default='5,10,20,33', help='accumulation windows for the YOLO datasets')
ap.add_argument('--val-seeds', default='8'); ap.add_argument('--test-seeds', default='9,10')
ap.add_argument('--imgsz', default='640'); ap.add_argument('--yolo-out', default='yolo_datasets', help='"" to skip building the YOLO datasets')
ap.add_argument('--logs', default='logs')
a, extra = ap.parse_known_args()

seeds = []
for part in a.seeds.split(','):
    part = part.strip()
    if not part: continue
    if '-' in part: lo, hi = map(int, part.split('-')); seeds += list(range(lo, hi + 1))
    else: seeds.append(int(part))
workers = a.workers or max(1, min(10, (os.cpu_count() or 2) // 2))
workers = min(workers, len(seeds))
nl = len([l for l in a.lights.split(',') if l.strip()])
os.makedirs(os.path.join(HERE, a.logs), exist_ok=True)
print(f'{len(seeds)} seeds x {nl} lighting = {len(seeds) * nl} clips of {a.duration:g} s, {workers} workers in parallel')

def start(seed):
    log = open(os.path.join(HERE, a.logs, f'seed{seed}.log'), 'w')
    cmd = [sys.executable, os.path.join(HERE, 'record.py'), '--lights', a.lights, '--seeds', str(seed), '--duration', str(a.duration),
           '--label-hz', a.label_hz, '--yolo-out', '', '--port', str(a.base_port + seed)] + extra
    return subprocess.Popen(cmd, stdout=log, stderr=subprocess.STDOUT, cwd=HERE), log

def last_speed(seed):
    try:
        with open(os.path.join(HERE, a.logs, f'seed{seed}.log'), 'rb') as f:
            f.seek(0, 2); f.seek(max(0, f.tell() - 600)); t = f.read().decode('utf8', 'ignore')
        m = re.findall(r'sim speed ([0-9.]+)x', t); return m[-1] if m else '-'
    except OSError:
        return '-'

def saved(seed):
    try: return open(os.path.join(HERE, a.logs, f'seed{seed}.log'), encoding='utf8', errors='ignore').read().count('] saved ')
    except OSError: return 0

queue, running, finished, failed, t0 = list(seeds), {}, [], [], time.time()
try:
    while queue or running:
        while queue and len(running) < workers:
            s = queue.pop(0); running[s] = start(s); time.sleep(15)  # stagger browser start-up
        for s, (p, log) in list(running.items()):
            if p.poll() is not None:
                log.close(); del running[s]
                (finished if p.returncode == 0 and saved(s) == nl else failed).append(s)
        done_clips = sum(saved(s) for s in seeds)
        speeds = ' '.join(f's{s}:{last_speed(s)}x' for s in running)
        print(f'\r[{(time.time() - t0) / 3600:5.2f} h] clips {done_clips}/{len(seeds) * nl}  running {speeds}' + ' ' * 10, end='', flush=True)
        time.sleep(10)
except KeyboardInterrupt:
    print('\nstopping workers ...')
    for p, log in running.values(): p.terminate()
    sys.exit(1)
print(f'\nrecording finished in {(time.time() - t0) / 3600:.2f} h; seeds ok: {finished}' + (f'; check logs for seeds {failed}' if failed else ''))
if a.yolo_out:
    print('building YOLO datasets ...')
    subprocess.run([sys.executable, os.path.join(HERE, 'evtools.py'), 'yolo', os.path.join(HERE, 'recordings'), '--out', os.path.join(HERE, a.yolo_out),
                    '--windows', a.windows, '--val-seeds', a.val_seeds, '--test-seeds', a.test_seeds, '--imgsz', a.imgsz])
print('ALL DONE')
