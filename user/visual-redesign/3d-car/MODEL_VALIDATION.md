# Model Validation Report — Phase K

## 1. Environment & Modelling Method Disclosure

- **Authoring method:** Pure-Python (`stdlib` + `numpy`) parametric loft and glTF 2.0 binary exporter at [`blender/build_master_car_glb.py`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/blender/build_master_car_glb.py), paired with [`blender/build_car_blender.py`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/blender/build_car_blender.py) for optional Blender `.blend` import/smoothing.
- **Blender availability:** Blender was **not installed** in the local Windows environment, so **no native `.blend` binary file** was generated. All geometry, materials, normals, and node hierarchy are reproduced deterministically by the Python exporter.
- **Viewer:** Standalone [`viewer.html`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/viewer.html) using Three.js `0.170.0` (`GLTFLoader`, `OrbitControls`, `RoomEnvironment` PMREM reflections). Zero dependencies were added to root `package.json`.

## 2. Iteration & Defects Caught by Visual Inspection

| Iteration | Defect Caught in Renders | Fix Applied |
| --- | --- | --- |
| v1 → v2 | `body_shell` triangle winding was inverted (transparent/back-face culled); floating B-pillar frame | Reversed loft and end-cap winding; set `doubleSided: true`; removed protruding box frame |
| v2 → v3 | Lower body shell sliced across lower half of wheel rims; white roof peak poked through canopy center; floating headlights, mirrors, and rear wing | Carved lateral wheel-well cutouts (`target_w = 0.605 m`) inside inner tyre sidewalls; lowered cockpit tub beltline below canopy glass; pitched headlights into nose slope; added real mirror stalks, wing pylons, and endplates |
| v3 → v4 (final) | `rim_alloy` appeared dark without an environment map; canopy slightly tall | Added `RoomEnvironment` + `PMREMGenerator` IBL in `viewer.html`, tuned `rim_alloy` (`metallic: 0.68, roughness: 0.28`), lowered canopy dome (`ry = 0.245 m`) and sunk headlights flush (`y = 0.415 m`) |

## 3. Standalone Browser Verification

Executed via Playwright Chromium (`1280 × 720`, SwiftShader WebGL) loading `viewer.html?model=/public/models/master-car.glb`:

- `statusText`: `"Drag to orbit 360° · Scroll to zoom · Real GLB loaded"`
- `rendered`: `10 / 10` angles
- `consoleErrors`: `[]` (**0 errors**)
- `pageErrors`: `[]` (**0 errors**)
- Interactive controls verified: mouse drag orbit and `#btn-reset` view reset executed without errors.

## 4. Multi-Angle Inspection Results

| # | Angle | Render File | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Front-right 3/4 | [`renders/01-front-right-3q.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/01-front-right-3q.png) | PASS | Solid monochrome body, sleek low canopy with reflections, crisp silver 5-spoke wheels |
| 2 | Front-left 3/4 | [`renders/02-front-left-3q.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/02-front-left-3q.png) | PASS | Symmetrical mirror image of front-right 3/4 |
| 3 | Rear-left 3/4 | [`renders/03-rear-left-3q.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/03-rear-left-3q.png) | PASS | Wing pylons/endplates, twin round tail lamps, twin exhausts, diffuser fins intact |
| 4 | Rear-right 3/4 | [`renders/04-rear-right-3q.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/04-rear-right-3q.png) | PASS | Symmetrical rear-right haunch and unobstructed rear wheel |
| 5 | Right side | [`renders/05-right-side.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/05-right-side.png) | PASS | Collinear wheels seated on ground, clear arches, silver rims/spokes/hubs clearly legible |
| 6 | Left side | [`renders/06-left-side.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/06-left-side.png) | PASS | Symmetrical profile, balanced wheelbase |
| 7 | Front | [`renders/07-front.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/07-front.png) | PASS | Low splitter, radiator mouth, flush headlights, symmetric mirrors & wheels |
| 8 | Rear | [`renders/08-rear.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/08-rear.png) | PASS | Clean Kamm rear fascia, twin tail lights, central exhausts, diffuser fins |
| 9 | Top | [`renders/09-top.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/09-top.png) | PASS | Symmetrical planform, clean canopy dome, zero body poke-through, unclipped |
| 10 | Bottom | [`renders/10-bottom.png`](file:///e:/GitHub%20Projects/portfolio-6606/user/visual-redesign/3d-car/renders/10-bottom.png) | PASS | Complete flat floor pan, diffuser fins, exhaust routing, symmetrical wheel clearance |

## 5. Known Limitations (Honest)

- No native `.blend` binary (Blender unavailable locally); future manual sculpting polish can import `public/models/master-car.glb` via `blender/build_car_blender.py`.
- Side intake scoops are crisp tapered geometric housings rather than hollow internal ducting.
- Draco/Meshopt compression (`gltfpack`) deferred to Stage Q; current Brotli-11 transfer size is already `81.0 KB`.
- Hero integration, mobile touch-drag device verification, and Astro bundle checks are out of scope for Phase K (assigned to Stages L–R).
