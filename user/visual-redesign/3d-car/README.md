# 3D Master Car Workspace — `portfolio-6606` (Phase K)

> **Status:** **In Progress — Standalone Asset Build & Multi-Angle Validation**  
> **Production Output:** `public/models/master-car.glb` (standalone — **not** yet integrated into Astro)  
> **Existing SVG:** `src/assets/master-car.svg` preserved untouched.

## Tooling Note (Verified Honestly)
- **Blender:** Not installed on this machine (`Get-Command blender`, `Program Files\Blender Foundation` checked empty).
- **Primary Export Pipeline Used:** Reproducible pure-Python + `numpy` glTF 2.0 binary (`.glb`) procedural loft/mesh builder (`blender/build_master_car_glb.py`), producing clean Y-up right-handed PBR geometry with verified outward normals.
- **Blender Parity Script:** `blender/build_car_blender.py` provided for opening/refining inside Blender later to save a native `.blend` file without redoing proportions.

## Directory Layout
- `README.md` — Workspace overview & tooling note.
- `MODEL_SPECIFICATION.md` — Exact physical dimensions, coordinate frame, and mesh hierarchy.
- `REFERENCE_VIEWS.md` — 7 orthogonal & 3/4 elevation design targets derived from `src/assets/master-car.svg`.
- `MATERIALS.md` — PBR material table (metallic/roughness, color polarity matching Light Editorial portfolio).
- `OPTIMIZATION_REPORT.md` — Actual measured vertex/triangle counts, material count, file size, and compression notes.
- `MODEL_VALIDATION.md` — Real multi-angle render inspection & standalone viewer verification results.
- `blender/` — Reproducible generator scripts (`build_master_car_glb.py`, `build_car_blender.py`).
- `renders/` — Multi-angle WebGL inspection renders captured from the real exported `master-car.glb`.
- `viewer.html` — Standalone Three.js `GLTFLoader` 360° inspection viewer (zero impact on root `package.json`).
