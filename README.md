# EvHosp: event-camera hospital robot simulator and benchmark

EvHosp is a browser-based simulator of a hospital ward for **privacy-preserving perception with event cameras**.
A Unitree Go2 robot dog carries a **stereo pair of Prophesee EVK4 (Sony IMX636) event cameras** and an **aligned RGB
camera** through a ward where nurses, doctors, walking patients, visitors, a porter with a wheelchair and patients in bed
go about their day. A **fixed event camera** watches the corridor. Every recording is labelled automatically for
**person detection, instance segmentation, time to collision (TTC), multi-person tracking, fall detection** and an
**event-versus-RGB safety analysis**, with event frames at several accumulation windows (5, 10, 20 and 33 ms by default).

The repository also contains the full benchmark pipeline (dataset builders, training and evaluation scripts) and the
scripts used for the sim-to-real experiments on a real EVK4 on a Go2 in a hospital and on the real PAF fall dataset
(DAVIS346).

![Overview](docs/figures/graphical_abstract.png)

## Why event cameras in a hospital

An event camera reports only per-pixel brightness changes. A static scene produces (almost) no data, and moving people
appear as sparse edges without colour, skin tone, clothing texture, documents or screens. This makes event sensing a
strong form of data minimisation for robots that work among patients. Events are not anonymous by default (gait and
silhouette remain, and video can be partly reconstructed), so the simulator is meant to be combined with on-robot
processing and short retention. Because all people in EvHosp are synthetic, perception models can be developed and
benchmarked without recording real patients.

![Privacy](docs/figures/privacy.png)

---

## Contents

- [Quick start](#quick-start)
- [The simulator](#the-simulator)
- [Recording from the command line](#recording-from-the-command-line)
- [Recording format](#recording-format)
- [Building the datasets](#building-the-datasets)
- [Benchmarks: training and evaluation](#benchmarks-training-and-evaluation)
- [Sim-to-real experiments](#sim-to-real-experiments)
- [Results](#results)
- [Repository layout](#repository-layout)
- [Contributors](#contributors)
- [Citation](#citation)
- [Credits and licences](#credits-and-licences)

---

## Quick start

Requirements: Python 3.8 or newer and a recent Chrome, Edge or Firefox with WebGL 2 (a GPU is strongly recommended).

```bash
git clone <this repository>
cd EvHosp
python serve.py                 # then open http://localhost:8000
```

`serve.py` uses only the Python standard library. It serves the page in `web/` and writes recordings to
`recordings/<session>/`.

For headless recording and the benchmark scripts:

```bash
pip install -r requirements.txt
python -m playwright install chromium   # only if neither Chrome nor Edge is installed
```

![Interface](docs/figures/interface.jpg)

## The simulator

![Ward](docs/figures/ward.jpg)

### Ward

24 m × 16 m: a 3 m corridor with handrails; four patient rooms (two double, two single) with beds, IV poles, monitors,
curtains and visitor chairs; reception and waiting area; elevators; nurses' station; staff room; pharmacy with the
robot's pick-up pad; treatment room; a parked gurney, wheelchair, crash cart and linen cart in the corridor.
Lighting presets: **day** (about 300 lux), **evening** (about 120 lux) and **night** (about 8 lux, corridor night lights
and a lit nurses' station, a high-dynamic-range scene).

### People

| Role | What they do | Action labels |
|---|---|---|
| Nurse | bedside rounds, station work, supplies from the pharmacy, breaks, hurrying to a patient, responding to robot alerts | walking, running, checking_patient, bending, sitting_down, sitting, getting_up, picking_up, drinking, talking |
| Doctor | rounds, talking at the station, treatment room | as above, turning_around |
| Walking patient | slow corridor walks, resting on chairs, may fall and get up | walking, sitting, falling, fallen, getting_up_floor |
| Visitor | elevator → reception → waiting area → patient room (often guided by the robot) → elevator | talking, sitting, waiting_for_robot, following_robot, waving |
| Porter + wheelchair patient | pushes a patient in a wheelchair | pushing_wheelchair, sitting_in_wheelchair |
| Patient in bed | lies on the mattress | lying_in_bed |

People give way to each other. People who watch for the robot stop or steer around it early; a share of
**distracted** people (slider or `--distracted`) steer late, which produces near misses and close encounters for the
TTC and safety tasks. A **fall-staging mode** makes walking patients go to random spots 3–10 m in front of the fixed
camera and either fall there or perform a look-alike action (bending, picking up, drinking, turning, standing), for
building fall datasets efficiently.

### Robot

Unitree Go2 with a kinematic trot and leg inverse kinematics. Tasks: medication deliveries (pharmacy → bedside, nurses'
station or treatment room), patrol, guiding visitors, going to a fallen patient and alerting staff, docking.
A **speed-and-separation safety controller** in the spirit of ISO/TS 15066 (acting on ground truth) slows down near people
and stops below a distance or TTC threshold. It can be switched off to collect near misses and contacts.

### Sensors

![Sensor and label pipeline](docs/figures/pipeline.png)

| Name | Where | Model |
|---|---|---|
| `ev_left`, `ev_right` | robot head, about 0.4 m high, tilted 10° | rectified stereo, 90° HFOV, baseline 4–30 cm (default 12 cm) |
| `rgb` | same optics and pixels as `ev_left` | global shutter, 15/30/60 fps, auto exposure (longest exposure first, then gain up to 16×), motion blur over the exposure, shot and read noise, full-well saturation, sRGB, JPEG, 8 ms readout |
| `ev_mono` | corridor ceiling, corridor ends at 1.4 m (frontal), station, rooms, waiting area, or the robot head | 82° HFOV |

**Event sensor model (per pixel):** logarithmic response; low-pass filter whose latency depends on illuminance
(220 µs at 1 klux, 1 ms at 5 lux); ON/OFF contrast threshold 0.25 with 3 % pixel-to-pixel mismatch; refractory period
1 ms; low-light cut-off; background noise 0.1 Hz per pixel; EVK4 resolution 1280 × 720 or 2 × 2 binned 640 × 360.
Scenes are rendered on the GPU at short internal time steps and events are timestamped within each step.
Optional calibration-style settings (`--on-off-ratio`, `--thr-noise`, `--floor-detail`, or `--calibrated`) are available
in `record.py`.

### Scripting in the browser

URL parameters for scripted runs, for example:

```
http://localhost:8000/?seed=3&light=night&res=2&nurses=2&doctors=1&patients=2&visitors=2&wheelchairs=1&bed=4&task=delivery&safety=0&mono=corridor_low_east&paused=1
```

`window.SIM` exposes the simulation: `SIM.advance(seconds)` steps it, and `SIM.noSensors = true` fast-forwards without
rendering the sensors.

---

## Recording from the command line

`record.py` starts the server, runs the simulator headless in Chrome or Edge (via Playwright), records one clip per
(seed, lighting) pair, and builds the YOLO datasets at the end.

```bash
# day, evening and night for seeds 1-3, 60 s each
python record.py --lights day,evening,night --seeds 1,2,3 --duration 60

# night only, native resolution, more people, safety controller off
python record.py --lights night --seeds 7 --duration 120 --res 1 --nurses 3 --visitors 3 --no-safety

# fall dataset: fall-staging in front of the low corridor camera, events of that camera only
python record.py --lights day,night --seeds 51,52 --duration 120 --fall-stage --fall-rate 0.4 \
    --mono corridor_low_east --patients 5 --event-cams ev_mono --no-rgb
```

Several workers in parallel (one `record.py` per seed, each on its own port):

```bash
python record_parallel.py --workers 8 --seeds 1-10 --lights day,evening,night --duration 120 --label-hz 30
```

Useful options (`python record.py -h` lists all):

| Option | Meaning |
|---|---|
| `--lights`, `--seeds`, `--duration`, `--warmup` | clips to record (warm-up is simulated without sensors) |
| `--res 1/2/4` | 1280×720, 640×360 (default) or 320×180 |
| `--label-hz` | label frames per second (10, 20, 30, 50); one event frame per label frame per window |
| `--masks N`, `--mask-cams`, `--mask-scale` | depth/class/instance masks every N label frames |
| `--export-frames`, `--windows` | also write per-clip event frames for the given windows |
| `--no-rgb`, `--event-cams` | skip RGB frames, or save events of some cameras only |
| `--no-safety`, `--distracted`, `--task` | robot behaviour and near-miss rate |
| `--fall-stage`, `--fall-rate`, `--confuse`, `--stage-near/far`, `--mono` | fall dataset recording |
| `--hfov`, `--tilt`, `--cam-up`, `--cam-fwd` | robot camera geometry |
| `--contrast`, `--noise-hz`, `--on-off-ratio`, `--thr-noise`, `--calibrated` | event sensor settings |
| `--show` | use a visible browser instead of headless |

Seeds 8 (validation) and 9–10 (test) are used as held-out splits by all dataset builders by default.

## Recording format

| File | Content |
|---|---|
| `meta.json` | settings, intrinsics and extrinsics of every camera, stereo baseline, RGB model, safety parameters, class and role names |
| `events_<camera>.bin` | 8 bytes per event: uint32 t (µs), uint16 x, uint16 y with polarity in bit 15 |
| `rgb_%06d.jpg`, `rgb_frames.jsonl` | RGB frames; exposure start/end, time available after readout, exposure, gain |
| `frames.jsonl` | one line per label frame: people (role, action, task, room, position, velocity, 18 joints in 3D), robot (pose, velocity, task, safety limit, joint angles, foot contacts, IMU), wheelchairs; per camera visible boxes (with depth and stereo disparity), amodal boxes, 2D joints, camera pose; a `safety` block |
| `gt_<camera>.bin` | per mask frame: uint16 depth (mm), uint8 class, uint8 instance (person id + 1; robot 20+; wheelchair 60+) |
| `actions.json` | action intervals per person and events: delivery, guide, fall, alert_staff, emergency_stop, near_miss, contact, detection; safety summary |
| `imu_dog0.bin` | float32 t, ax, ay, az, gx, gy, gz |
| `event_frames/` | optional event frames for several accumulation windows, with labels |

Classes: 0 background, 1 person, 2 robot, 3 furniture, 4 medical equipment, 5 wheelchair or gurney.

**Safety record (robot left camera), per label frame and person:** centre distance, footprint **gap** (person disc
r = 0.22 m, robot capsule 0.78 × 0.38 m), **TTC** at constant velocities, closing speed, visibility, visible pixels,
events on the person, image speed, the RGB verdict (detectable, or why not: not_visible, motion_blur, underexposed,
saturated, noise) and the ISO/TS 15066 protective separation distance for the reaction time of each pipeline.

Reading events and frames:

```python
from evtools import load_meta, load_frames, load_events, accumulate
m = load_meta(d); frames = load_frames(d); ev = load_events(d, 'ev_left')
counts, n = accumulate(ev, t0_us, t1_us, m['width'], m['height'])   # uint8 [2 (OFF, ON), H, W]
```

`evtools.py` also exports frames and labels:

```bash
python evtools.py info    recordings/<session>
python evtools.py export  recordings/<session> --windows 5,10,20,33.33 [--mode stream] [--png 20]
python evtools.py masks   recordings/<session> --camera ev_left
python evtools.py coco    recordings/<session> --camera ev_left --window 10
python evtools.py safety  recordings/<session>       # event vs RGB latency, TTC, near misses, violations
```

---

## Building the datasets

| Task | Command | Output |
|---|---|---|
| Detection and segmentation (YOLO format, ON green / OFF red frames) | `python evtools.py yolo recordings --windows 5,10,20,33 --val-seeds 8 --test-seeds 9,10` | `yolo_datasets/{detect,segment}_<W>ms/` |
| Time to collision | `python ttc_dataset.py recordings --windows 5,10,20,33 --out ttc_datasets` | `ttc_datasets/<W>ms/{train,val,test}.npz` |
| Fall detection (fixed camera clips) | `python fall_dataset.py recordings/evhosp_* --windows 5,10,20,33 --val-seeds 61,62 --test-seeds 57,58` | `fall_datasets/<W>ms/{train,val,test}.npz` |
| RGB baseline (same people, same splits) | `python rgb_yolo.py recordings --val-seeds 8 --test-seeds 9,10` | `yolo_datasets/detect_rgb/` and a trained model |

`fall_dataset.py --delete-after` removes each recording once its clips are written, to save disk.

## Benchmarks: training and evaluation

All models are trained once per accumulation window and tested on every window (cross-accumulation).

| Script | What it does |
|---|---|
| `train_yolo.py` | YOLO26n detection / YOLO26n-seg segmentation per window, then the cross-window matrix (`results/<task>_cross_*.csv`) |
| `ttc_train.py` | TTCNet (CNN on stacked event crops + box geometry; inverse TTC and risk class) and the classical looming baseline |
| `track_eval.py` | detector per window + ByteTrack / BoT-SORT on the test sequences; HOTA, DetA, AssA, MOTA, IDF1, ID switches |
| `track_motion.py` | re-scores tracking by motion state: moving people, still people with a moving robot, both still |
| `fall_train.py` | FallNet3D (3D CNN) fall / no-fall per window; tests per window, per lighting and per look-alike action; `--robust` adds ON/OFF swap, count scaling and noise augmentation |
| `rgb_yolo.py` | RGB YOLO26n baseline trained like the event detectors |
| `safety_compare.py` | event vs RGB person detection for robot safety: recall by distance, TTC and image speed; delay to first detection |

```bash
pip install -U ultralytics torch
python train_yolo.py --task detect  --windows 5,10,20,33 --epochs 100 --device 0
python train_yolo.py --task segment --windows 5,10,20,33 --epochs 100 --device 0
python ttc_train.py  --windows 5,10,20,33 --epochs 30 --device cuda
python track_eval.py recordings --windows 5,10,20,33 --trackers bytetrack,botsort --device 0
python track_motion.py recordings --tracking results/tracking
python fall_train.py --windows 5,10,20,33 --epochs 40 --device cuda            # add --robust for the sim-to-real model
python rgb_yolo.py recordings --val-seeds 8 --test-seeds 9,10 --epochs 30 --device 0
python safety_compare.py recordings --windows 10,33 --test-seeds 9,10 --device 0
```

## Sim-to-real experiments

| Script | Experiment |
|---|---|
| `test_real.py` | zero-shot test of the simulator-trained detection and segmentation models on real EVK4 data recorded from a Go2 in a hospital (YOLO-format yaml files) |
| `compare_real_sim.py` | statistics of real vs simulated event frames (activity, ON share, speckle, edge thickness) |
| `paf_test.py` | zero-shot fall / no-fall on the real PAF dataset (DAVIS346, AEDAT 2.0); clips cut like the simulator clips; both polarity conventions |
| `paf_finetune.py` | data efficiency: training from scratch vs fine-tuning the simulator model on k = 1, 2, 4, 8 real subjects (person-disjoint folds) |
| `export_paper_frames.py` | exports qualitative fall, TTC and accumulation-window frames from test recordings |

```bash
python test_real.py --det-yaml /path/to/real_evk4/event_dataset.yaml --seg-yaml /path/to/real_evk4/event_segmentation_dataset.yaml
python compare_real_sim.py --real /path/to/real_10ms_pngs --sim yolo_datasets/detect_10ms/images/train --n 500
python paf_test.py PAF.zip --windows 5,10,20,33 --device cuda --runs runs_fall_robust
python paf_finetune.py --clips paf_clips --pretrained runs_fall_robust --windows 10,20 --k 1,2,4,8 --repeats 3 --device cuda
```

The PAF dataset is available from its authors: <https://github.com/CrystalMiaoshu/PAFBenchmark>.

---

## Results

Test seeds 9 and 10, all lightings, unless stated otherwise.

**Detection and segmentation (YOLO26n / YOLO26n-seg, each model on its own window)**

| Window | Box P | Box R | Box mAP50 | Box mAP50-95 | Mask mAP50 | Mask mAP50-95 |
|---|---|---|---|---|---|---|
| 5 ms  | 0.923 | 0.714 | 0.812 | 0.635 | 0.724 | 0.468 |
| 10 ms | 0.938 | 0.740 | 0.821 | 0.654 | **0.755** | **0.494** |
| 20 ms | 0.915 | 0.730 | **0.828** | **0.658** | 0.750 | 0.491 |
| 33 ms | 0.911 | 0.725 | 0.817 | 0.647 | 0.730 | 0.480 |

![Cross-window](docs/figures/cross_window.png)

**Multi-person tracking (BoT-SORT, best window):** HOTA 0.416, MOTA 0.664 at 10 ms.

![Tracking](docs/figures/tracking.png)

**Time to collision:** TTCNet reaches a critical-case recall of 0.54–0.74 across windows, against 0.04 for the looming
baseline.

![TTC frames](docs/figures/ttc_frames.png)

**Fall detection (simulation):** F1 up to 0.99 at threshold 0.5; AUROC 0.997–0.999 for all 16 train/test window pairs.

![Fall frames](docs/figures/fall_frames.png)

![Fall analysis](docs/figures/fall_analysis.png)

**Sim-to-real, real EVK4 on a Go2 in a hospital (10 ms models, zero-shot)**

| Task | P | R | mAP50 | mAP50-95 |
|---|---|---|---|---|
| Detection (box) | 0.727 | 0.795 | 0.722 | 0.558 |
| Segmentation (box) | 0.627 | 0.638 | 0.671 | 0.432 |
| Segmentation (mask) | – | – | 0.549 | 0.319 |

**Sim-to-real, real PAF falls (DAVIS346, zero-shot):** the robust simulator model reaches AUROC 0.86 [0.77, 0.93] at
10 ms. With simulator pre-training, two real subjects give the accuracy that training from scratch reaches with four.

![PAF](docs/figures/paf_real_falls.png)

**Event versus RGB for robot safety:** the two are complementary. RGB detects more people overall (recall 0.91 vs
0.76 for 10 ms events), while events keep a higher recall for fast-moving people, most clearly at night (0.76 vs 0.64).

![Event vs RGB](docs/figures/event_vs_rgb.png)

---

## Repository layout

```
EvHosp/
├── web/                     simulator (open through serve.py)
│   ├── index.html
│   ├── app.js               bundled simulator (three.js r170 included)
│   └── assets/              avatars, motion clips, Go2 model, textures, licenses.json
├── serve.py                 local server, writes recordings/
├── record.py                headless command-line recording
├── record_parallel.py       parallel recording over seeds
├── evtools.py               reading, exporting, masks, COCO, safety summary, YOLO datasets
├── ttc_dataset.py, fall_dataset.py, rgb_yolo.py              dataset builders
├── train_yolo.py, ttc_train.py, track_eval.py, track_motion.py, fall_train.py, safety_compare.py   benchmarks
├── test_real.py, compare_real_sim.py, paf_test.py, paf_finetune.py, export_paper_frames.py         sim-to-real
├── docs/figures/            figures used in this README
└── requirements.txt
```

## Notes

- Rendering speed depends strongly on the GPU. Without a GPU, headless Chrome falls back to software rendering, which
  runs far below real time (minutes per simulated second with all cameras at 640 × 360); use `--event-cams` and
  `--no-rgb` to record only what a dataset needs.
- The robot acts on ground truth, not on a perception model. The RGB camera reuses the left event camera's render
  (same lens, no lens distortion, no rolling shutter).
- Six avatar identities are reused with height variation. Patients in bed are static and produce events only from the
  robot's own motion. Lens distortion, mains flicker and the EVK4 event-rate controller are not modelled.

## Contributors

- **Muhammad Hamza Zafar**

## Citation

If you use EvHosp, please cite:

```bibtex
@article{zafar_evhosp,
  title   = {EvHosp: A Privacy-Preserving Event-Camera Simulator and Multi-Task Benchmark for Safe Robot Navigation in Hospitals},
  author  = {Zafar, Muhammad Hamza},
  journal = {Robotics and Autonomous Systems},
  note    = {under review},
  year    = {2027}
}
```

## Credits and licences

Third-party assets keep their own licences (details in `web/assets/licenses.json`):

- Human avatars and many motion clips: Microsoft Rocketbox Avatar Library (MIT License).
- Fall, bend, pick-up and get-up clips: CMU Graphics Lab Motion Capture Database (free for any use), retargeted to the Rocketbox skeleton.
- Unitree Go2 meshes and kinematics: MuJoCo Menagerie (BSD 3-Clause License, Copyright Unitree Robotics).
- three.js r170 (MIT License).
