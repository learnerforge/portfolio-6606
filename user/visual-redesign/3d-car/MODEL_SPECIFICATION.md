# 3D Model Specification — Original Vintage Endurance Prototype

## 1. Coordinate System & Scale
- **Format:** glTF 2.0 Binary (`.glb`), right-handed **Y-up**, meters (`1 unit = 1 m`).
- **Facing direction:** Front nose toward **`+X`**, roof toward **`+Y`**, right side toward **`+Z`**, left side toward **`-Z`** (exact match to right-facing orthographic `src/assets/master-car.svg`!).
- **Ground contact:** All four tyre outer bottoms rest precisely on **`y = 0.000 m`**.

## 2. Locked Dimensions (Derived from `master-car.svg` & 1970s Endurance Ratios)
| Dimension | Value | Ratio / Note |
| --- | --- | --- |
| Overall length (`L`) | `4.12 m` (`x: -2.06 → +2.06`) | Classic short-tail endurance footprint |
| Overall width (`W`) | `1.94 m` (`z: -0.97 → +0.97`) | Broad planted racing stance |
| Overall height (`H`) | `1.06 m` (`y: 0.00 → +1.06`) | Ultra-low teardrop cabin (`L/H = 3.89 : 1`) |
| Wheelbase (`WB`) | `2.38 m` (`x_rear = -1.18`, `x_front = +1.20`) | `WB/L = 0.578` (exact match to `master-car.svg`!) |
| Track width (front / rear) | `1.58 m` / `1.64 m` | Tires sit cleanly inside sculpted arches |
| Wheel outer radius (`r`) | `0.34 m` (`d = 0.68 m`) | Exact collinear axle height **`y = 0.34 m`** |
| Tyre width (front / rear) | `0.26 m` / `0.31 m` | Authentic wider endurance rear rubber |
| Ground clearance (sill) | `0.11 m` | Clean gap above ground shadow plane |

## 3. Named Mesh Hierarchy
- `body_shell` — Sculpted multi-station lofted nose, fenders, cabin roof, rear haunches & Kamm-tail deck
- `cockpit_glass` — Wraparound teardrop windscreen & side glass canopy (tinted transparent PBR)
- `window_frames` — Crisp dark anodized A/B-pillar & canopy trim strips
- `rear_spoiler` — Integrated short-tail ducktail / Gurney lip
- `underbody_floor` — Flat aerodynamic undertray & rear diffuser fins
- `front_intake` — Recessed front radiator mouth
- `headlights_glass` & `headlights_bucket` — Flush rounded front headlamp enclosures
- `taillights_lens` — Twin round endurance rear tail lamps
- `side_mirrors` — Left/right aerodynamic teardrop mirrors
- `rear_vents_exhaust` — Twin rear exhaust tailpipes & dark engine-deck grille strip
- `wheel_fl`, `wheel_fr`, `wheel_rl`, `wheel_rr` — Separate named wheel assemblies (tyre + deep-dish metallic rim + 5 spokes + center-lock hub + brake disc + caliper) positioned for independent future rotation!
