#!/usr/bin/env python3
"""Record labelled clips from the command line (Anaconda Prompt, terminal).

Starts the local server, runs the simulator in batch mode, waits until every clip is recorded and its event frames are
exported, then stops. The 3D rendering needs a browser engine (WebGL) on your GPU:

  default      headless: no window. Uses Microsoft Edge or Google Chrome already installed, driven by Playwright
               (one-time setup:  pip install playwright). Nothing to keep open; progress is printed here.
  --show       opens the simulator in your normal browser instead (keep that window open and in front).

Example:
  python record.py --lights day,evening,night --seeds 1,2,3 --duration 60
  python record.py --lights night --seeds 7 --duration 120 --res 1 --nurses 3 --visitors 3 --no-safety

One clip per (seed, lighting) pair goes to recordings/<session>/, with event frames for every accumulation window in
recordings/<session>/event_frames/ (PNG images: ON green, OFF red; .npz counts; .jsonl labels).
"""
import argparse, os, subprocess, sys, time, webbrowser, urllib.request, glob
from urllib.parse import urlencode

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('--lights', default='day,evening,night', help='comma list of day, evening, night')
ap.add_argument('--seeds', default='1', help='comma list of seeds; each seed gives a different run')
ap.add_argument('--duration', type=float, default=60, help='seconds of simulated time per clip')
ap.add_argument('--windows', default='5,10,20,33', help='accumulation windows in ms for the YOLO datasets built at the end')
ap.add_argument('--yolo-out', default='yolo_datasets', help='folder for the YOLO detect/segment datasets built from ALL recordings at the end; "" to skip')
ap.add_argument('--imgsz', type=int, default=640, help='width of the saved YOLO images (event counts binned down; 640 for --res 2)')
ap.add_argument('--val-seeds', default='8', help='seeds that go to the YOLO val split'); ap.add_argument('--test-seeds', default='9,10', help='seeds that go to the YOLO test split')
ap.add_argument('--export-frames', action='store_true', help='also write per-clip event_frames/ (npz + PNG for every camera and window); off by default to save disk')
ap.add_argument('--masks', default='1', help='depth/class/instance masks every Nth label frame (1 = every frame, needed for segmentation), 0 for none')
ap.add_argument('--label-hz', default='20', help='label frames per second (10, 20, 30, 50); one event frame per label frame per window')
ap.add_argument('--warmup', default='30', help='seconds simulated before each clip so people spread out')
ap.add_argument('--res', default='2', help='2: 640x360, 1: 1280x720, 4: 320x180')
ap.add_argument('--no-rgb', action='store_true', help='do not save RGB frames')
ap.add_argument('--no-safety', action='store_true', help='robot safety controller off (more near misses and contacts)')
ap.add_argument('--task', default='mixed', choices=['mixed', 'delivery', 'patrol', 'follow', 'idle'])
ap.add_argument('--mono', default='corridor_east', help='single event camera mount: corridor_east, corridor_west, corridor_low_east, corridor_low_west (1.4 m, frontal), station, room_101, room_103, waiting, robot_mono, none')
ap.add_argument('--fall-rate', type=float, default=0.06, help='chance that a walking patient falls on each leg of a walk (default 0.06; 0.3-0.5 for a fall dataset)')
ap.add_argument('--fall-stage', action='store_true', help='fall dataset mode: walking patients go to random spots 3-10 m in front of the fixed camera (--mono) and fall there (--fall-rate) or do a look-alike action (bend, pick up, drink, turn; --confuse); falls happen only there')
ap.add_argument('--confuse', type=float, default=0.5, help='with --fall-stage: chance of a look-alike action at a spot where the patient did not fall')
ap.add_argument('--stage-near', type=float, default=3.0); ap.add_argument('--stage-far', type=float, default=10.0, help='with --fall-stage: distance range from the fixed camera (m)')
ap.add_argument('--distracted', type=float, default=0.3, help='share of patients and visitors who do not watch for the robot')

for k, d in (('nurses', 2), ('doctors', 1), ('patients', 1), ('visitors', 2), ('wheelchairs', 1), ('bed', 3), ('dogs', 1)):
    ap.add_argument('--' + k, type=int, default=d)
ap.add_argument('--hfov', type=float, default=90, help='horizontal field of view of the Go2 cameras in degrees (match your real lens)')
ap.add_argument('--tilt', type=float, default=10, help='upward tilt of the Go2 cameras in degrees (negative looks down)')
ap.add_argument('--cam-up', type=float, default=0.0, help='raise the Go2 cameras by this many metres above the default head mount (~0.40 m above the floor)')
ap.add_argument('--cam-fwd', type=float, default=0.0, help='move the Go2 cameras forward by this many metres')
ap.add_argument('--mask-scale', type=int, default=1, help='store masks at 1/N resolution (2 halves width and height; YOLO labels are normalised, so 2 is fine)')
ap.add_argument('--mask-cams', default='ev_left', help='cameras to store masks for (default ev_left, the Go2 camera used for YOLO); "all" for every camera')
ap.add_argument('--event-cams', default='all', help='cameras whose events are saved (default all); e.g. ev_mono for a fall dataset, which saves about 2/3 of the disk')
ap.add_argument('--on-off-ratio', type=float, default=1.0, help='ON/OFF threshold ratio (default 1, symmetric; calibrated setting 2.0)')
ap.add_argument('--thr-noise', type=float, default=0.0, help='per-event threshold noise, stronger in the dark (default off; calibrated setting 0.15)')
ap.add_argument('--noise-hz', type=float, default=0.1, help='background noise events per pixel per second')
ap.add_argument('--contrast', type=float, default=0.25, help='contrast threshold (0.25 = 25 %%)')
ap.add_argument('--floor-detail', type=float, default=1.0, help='floor texture contrast (default 1; calibrated setting 0.15)')
ap.add_argument('--calibrated', action='store_true', help='use the settings calibrated on real EVK4 Go2 data: --on-off-ratio 2.0 --thr-noise 0.15 --floor-detail 0.15')
ap.add_argument('--no-gpu-pin', action='store_true', help='do not hide Mesa software drivers from the headless browser (Linux)')
ap.add_argument('--port', type=int, default=8000)
ap.add_argument('--show', action='store_true', help='open the simulator in a visible browser window instead of headless')
ap.add_argument('--engine', default='auto', choices=['auto', 'msedge', 'chrome', 'chromium-new', 'chromium'], help='headless browser engine (auto: Edge, then Chrome, then Playwright Chromium)')
ap.add_argument('--browser-arg', action='append', default=[], help='extra flag for the headless browser (repeatable), e.g. --browser-arg=--use-angle=gl')
ap.add_argument('--browser', default='', help='with --show: browser to use, e.g. a path with %%s; default: system browser')
a = ap.parse_args()
if a.calibrated: a.on_off_ratio, a.thr_noise, a.floor_detail = 2.0, 0.15, 0.15

lights = [l.strip() for l in a.lights.split(',') if l.strip()]
bad = [l for l in lights if l not in ('day', 'evening', 'night')]
if bad: sys.exit(f'unknown lighting: {bad}')
seeds = [s.strip() for s in a.seeds.split(',') if s.strip()]
expected = len(lights) * len(seeds)
out = os.path.join(HERE, 'recordings'); os.makedirs(out, exist_ok=True)
before = set(os.listdir(out))

server = subprocess.Popen([sys.executable, os.path.join(HERE, 'serve.py'), '--port', str(a.port)])
url0 = f'http://localhost:{a.port}/'
for _ in range(50):
    try:
        urllib.request.urlopen(url0 + 'api/ping', timeout=1); break
    except Exception:
        time.sleep(0.2)
else:
    server.terminate(); sys.exit(f'server did not start on port {a.port} (is another copy running? try --port 8001)')

q = {'batch': ','.join(lights), 'seeds': ','.join(seeds), 'seed': seeds[0], 'light': lights[0], 'dur': str(int(a.duration) if a.duration == int(a.duration) else a.duration),
     'windows': a.windows if a.export_frames else '0', 'masks': a.masks, 'labelhz': a.label_hz, 'warm': a.warmup, 'res': a.res, 'rgb': '0' if a.no_rgb else '1',
     'safety': '0' if a.no_safety else '1', 'onoff': a.on_off_ratio, 'thrnoise': a.thr_noise, 'noisehz': a.noise_hz, 'contrast': a.contrast, 'floor': a.floor_detail, 'hfov': a.hfov, 'tilt': a.tilt, 'camup': a.cam_up, 'camfwd': a.cam_fwd, 'maskscale': a.mask_scale, **({'maskcams': a.mask_cams} if a.mask_cams and a.mask_cams != 'all' else {}), **({'evcams': a.event_cams} if a.event_cams and a.event_cams != 'all' else {}), 'task': a.task, 'mono': a.mono, 'falls': a.fall_rate, **({'fallstage': 1, 'confuse': a.confuse, 'stagenear': a.stage_near, 'stagefar': a.stage_far} if a.fall_stage else {}), 'distracted': a.distracted,
     'nurses': a.nurses, 'doctors': a.doctors, 'patients': a.patients, 'visitors': a.visitors, 'wheelchairs': a.wheelchairs, 'bed': a.bed, 'dogs': a.dogs}
url = url0 + '?' + urlencode(q)
print(f'{expected} clip(s): lighting {lights} x seeds {seeds}, {a.duration:g} s each; YOLO windows {a.windows} ms at {a.imgsz} px')
pw = page = browser = None
if a.show:
    print('Opening', url)
    (webbrowser.get(a.browser) if a.browser else webbrowser).open(url)
else:
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        server.terminate(); sys.exit('Headless mode needs Playwright:  pip install playwright   (or run with --show to use a visible browser)')
    pw = sync_playwright().start()
    SOFT = ('swiftshader', 'llvmpipe', 'softpipe', 'software', 'basic render')
    base = ['--ignore-gpu-blocklist', '--enable-gpu-rasterization']
    env = None
    if sys.platform.startswith('linux'):
        # Headless: never draw through a forwarded X display (ssh -X), and hide Mesa's software devices when NVIDIA's exist.
        env = {k: v for k, v in os.environ.items() if k not in ('DISPLAY', 'WAYLAND_DISPLAY')}
        vk = sorted(glob.glob('/usr/share/vulkan/icd.d/*nvidia*.json') + glob.glob('/etc/vulkan/icd.d/*nvidia*.json'))
        egl = sorted(glob.glob('/usr/share/glvnd/egl_vendor.d/*nvidia*.json') + glob.glob('/etc/glvnd/egl_vendor.d/*nvidia*.json'))
        if vk and not a.no_gpu_pin: env['VK_ICD_FILENAMES'] = env['VK_DRIVER_FILES'] = vk[0]
        if egl and not a.no_gpu_pin: env['__EGL_VENDOR_LIBRARY_FILENAMES'] = egl[0]
        if vk or egl: print('Using NVIDIA drivers:', ', '.join(vk[:1] + egl[:1]))
        H = ['--ozone-platform=headless']
        flagsets = [('EGL via ANGLE', H + ['--use-gl=angle', '--use-angle=gl-egl']),
                    ('Vulkan', H + ['--use-angle=vulkan', '--enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan']),
                    ('EGL', H + ['--use-gl=egl']), ('OpenGL via ANGLE', H + ['--use-angle=gl']), ('default', H)]
    elif sys.platform == 'darwin':
        flagsets = [('Metal', ['--use-angle=metal']), ('default', [])]
    else:
        flagsets = [('Direct3D 11', ['--use-angle=d3d11']), ('default', [])]
    engines = ['msedge', 'chrome', 'chromium-new', 'chromium'] if a.engine == 'auto' else [a.engine]
    probe = "() => { const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); if (!g) return 'no webgl'; const e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER); }"
    best = None  # (browser, engine, label, renderer)
    for eng in engines:
        kw = {} if eng == 'chromium' else {'channel': 'chromium' if eng == 'chromium-new' else eng}
        for label, flags in flagsets:
            try:
                b = pw.chromium.launch(headless=True, args=['--headless=new'] + base + flags + a.browser_arg, **kw, **({'env': env} if env else {}))
            except Exception as e:
                print(f'  {eng}: not available ({str(e).splitlines()[0][:90]})'); break
            try:
                pg = b.new_page(); r = pg.evaluate(probe); pg.close()
            except Exception as e:
                r = f'failed: {str(e).splitlines()[0][:60]}'
            hw = r != 'no webgl' and not r.startswith('failed') and not any(k in r.lower() for k in SOFT)
            print(f'  {eng} + {label}: {r[:110]}')
            if hw:
                if best: best[0].close()
                best = (b, eng, label, r); break
            if best is None and r != 'no webgl' and not r.startswith('failed'):
                best = (b, eng, label, r)  # software fallback, kept only if nothing better turns up
            else:
                b.close()
        if best and not any(k in best[3].lower() for k in SOFT):
            break
    if best is None:
        pw.stop(); server.terminate()
        sys.exit('No browser engine with WebGL found. Install Google Chrome, or run:  python -m playwright install chromium   or use --show')
    browser = best[0]
    print(f'Headless engine: {best[1]} ({best[2]})')
    page = browser.new_page(viewport={'width': 1280, 'height': 800})
    page.on('pageerror', lambda e: print('\n  page error:', e))
    page.goto(url + '&headless=1')
    page.wait_for_function("() => window.SIM && document.getElementById('loading').classList.contains('done')", timeout=600000)
    gpu = page.evaluate('SIM.gpu') or 'unknown'
    print('Renderer:', gpu)
    if any(k in gpu.lower() for k in ('swiftshader', 'llvmpipe', 'software', 'basic render')):
        print('  WARNING: no GPU path worked headless, this is software rendering and will be very slow.\n  Install Google Chrome (engine chrome often finds the GPU), check the GPU driver (nvidia-smi / glxinfo -B), or use --show.')

def finished(d):
    p = os.path.join(out, d)
    if a.export_frames:
        return os.path.exists(os.path.join(p, 'event_frames', 'index.json'))
    return os.path.exists(os.path.join(p, 'actions.json'))

t0 = time.time(); done = set()
try:
    while len(done) < expected:
        (page.wait_for_timeout(3000) if page is not None else time.sleep(3))
        mine = tuple(f'_seed{sd}_{lt}' for sd in seeds for lt in lights)  # only this run's clips (several runs can share recordings/)
        new = [d for d in os.listdir(out) if d not in before and d.endswith(mine) and os.path.isdir(os.path.join(out, d))]
        for d in sorted(new):
            if d not in done and finished(d):
                done.add(d); print('\r' + ' ' * 90 + '\r', end=''); print(f'  [{len(done)}/{expected}] saved recordings/{d}  ({(time.time() - t0) / 60:.1f} min)')
        cur = [d for d in new if d not in done]
        if cur:
            p = os.path.join(out, cur[-1], 'frames.jsonl'); n = sum(1 for _ in open(p)) if os.path.exists(p) else 0
            extra = ''
            if page is not None:
                try:
                    r, up = page.evaluate('[SIM.rtf || 0, SIM.uploadPending ? SIM.uploadPending() : 0]')
                    extra = f"  ·  sim speed {r:.3f}x real time" + (f"  ·  writing {up / 1e6:.0f} MB" if up > 5e6 else '')
                except Exception: pass
            print(f'\r  recording {cur[-1]}: {n} label frames{extra}   ', end='', flush=True)
except KeyboardInterrupt:
    print('\nstopped by user')
finally:
    print()
    if browser is not None:
        try: browser.close()
        except Exception: pass
    if pw is not None: pw.stop()
    server.terminate()
print(f'Done: {len(done)} clip(s) in {out}.' + (' You can close the browser tab.' if a.show else ''))
if a.yolo_out and done:
    print(f'Building YOLO datasets ({a.windows} ms, {a.imgsz} px) from all recordings into {a.yolo_out} ...')
    subprocess.run([sys.executable, os.path.join(HERE, 'evtools.py'), 'yolo', out, '--out', os.path.join(HERE, a.yolo_out), '--windows', a.windows,
                    '--imgsz', str(a.imgsz), '--val-seeds', a.val_seeds, '--test-seeds', a.test_seeds])
print('Check one with:  python evtools.py info recordings/<session>   and   python evtools.py safety recordings/<session>')
