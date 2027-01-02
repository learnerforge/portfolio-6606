# Master Racing Car Design Specification — portfolio-6606

> **Stage:** **B — Visual Asset Preparation (Locked from `master-car-ref-01.jpg`)**  
> **Source Mapping:** Uniform scale `s = 352 / 1083 = 0.325023` applied to `reference-media/master-car-ref-01.jpg` (`1344 × 756`, bbox `x:[130, 1213]`, `y:[241, 535]`, `L/H = 3.684 : 1`). Zero non-uniform distortion.

---

## 1. Design Identity

- **Archetype:** Classic 1960s–early 1970s endurance sports-prototype racing automobile (original composite silhouette inspired by the era — *not* an exact trademarked replica of any single manufacturer).
- **View Angle:** **Strict orthographic 2D side elevation (`0°` pitch, `0°` yaw)**, facing **right (`+X`)** on a perfectly horizontal ground baseline.
- **Why Strict Side Profile:**
  - Cleanest symmetry for MotionPath alignment and wheel rotation around exact circular centers.
  - Instantly recognizable even at small mobile scale (`72px–92px` wide).
  - Supports deterministic pitch (`±1.5°` braking/acceleration) and subtle slip-angle offsets without perspective distortion.

---

## 2. Locked Proportional Geometry (Measured Canonical Coordinates)

Canonical SVG canvas: **`viewBox="0 0 400 140"`** (car length spans `x = 24.0` to `x = 376.0` → `352.0` units total, leaving clean padding inside the canvas for subtle exhaust strokes & rotation pivots).

| Feature | Reference Pixels (`1344 × 756`) | Canonical SVG (`400 × 140`) | Rationale |
| --- | --- | --- | --- |
| Overall body length (`L`) | `x: 130 → 1213` (`1083 px`) | `x: 24.0 → 376.0` (`352.0`) | Uniform scale `s = 0.325023` |
| Overall roof height (`H`) | `y: 241 → 535` (`294 px`) | `y: 22.4 → 118.0` (`95.6`) | Preserves exact `3.68 : 1` reference stance |
| Ground baseline (`y_ground`) | Tire bottom tangent `y = 535` (`0 px` delta) | `y = 118.0` | Exact contact point for road/wheel alignment |
| Rocker sill / clearance | `y ≈ 502` | `y = 107.3` (`10.7` clearance) | Low racing stance above ground baseline |
| Beltline / door crease | `y ≈ 435` | `y = 85.7` | Crisp horizontal character line |
| Wheelbase (`WB`) | `981.0 - 355.5 = 625.5 px` (`WB/L = 0.578`) | `301 - 97 = 204.0` (`WB/L = 0.580`) | Measured endurance wheelbase |
| Rear axle center (`x_r, y_r`) | `(355.5, 427.5)` | **`(97, 84.5)`** | Exact collinear horizontal axis |
| Front axle center (`x_f, y_f`) | `(981.0, 434.0)` | **`(301, 84.5)`** | Exact collinear horizontal axis (`y_f === y_r`) |
| Tire outer radius (`r_f = r_r`) | Rear `107.5 px`, Front `101.0 px` (~6% raster delta) | **`r = 33.5`** (`d = 67.0`) | Normalized equal circles; bottoms touch `y = 118.0` |
| Wheel rim inner radius | `~0.60 × r_outer` | `r = 21.0` / inner `17.0` / hub `5.0` | Minimal 5-spoke tick racing wheel |
| Roof apex | `x ≈ 650–690, y = 241` | `x ≈ 193–206, y = 22.4` | Low teardrop central cabin |
| Tail spoiler lip | `x = 130, y = 331` | `(24.0, 51.7)` | Compact Kurzheck short tail |
| Nose tip | `x = 1213, y = 454` | `(376.0, 91.7)` | Low rounded plunging nose |

---

## 3. Visual & Stroke Constraints

- **Background:** Pure flat white (`#FFFFFF`) or fully transparent (`none`). Zero scenery, zero shadows, zero texture.
- **Ink:** Pure monochrome solid black (`#111111` or `currentColor`) strokes. Zero fills (except optional tiny solid wheel center nut if approved).
- **Line Weights (relative to `400 × 140` viewBox):**
  - Primary silhouette & tire outer circles: **`1.75px`–`2.0px`** (visually crisp when rendered at `150px` wide).
  - Interior character lines (window aperture, fender crease, wheel spokes, door seam hint): **`1.0px`–`1.25px`**.
  - Caps & joins: `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Mandatory Exclusions:**
  - **NO** driver, helmet, or figure inside cockpit.
  - **NO** text, racing numbers, roundels, brand logos, or sponsor decals.
  - **NO** headlights flare, smoke clouds, flames, or cartoon speed lines baked into the car body.
  - **NO** cross-hatching, stippling, gradients, fills, or drop shadows.
  - **NO** road or ground scenery baked into the master car image (road is generated separately by `ROAD_SYSTEM.md`).

---

## 4. Reusable SVG Group Architecture (Canonical 9-Group Rig)

```xml
<svg viewBox="0 0 400 140" fill="none" aria-hidden="true" focusable="false">
  <g id="master-car">
    <g id="car-exhaust" />      <!-- 1–3 optional stroke-dashed lines behind tail -->
    <g id="car-underbody" />    <!-- flat minimal contact/shadow rule at y = 118 -->
    <g id="car-body">           <!-- central hull, roofline, rear haunch, rocker sill -->
      <g id="car-nose" />       <!-- rounded plunging nose, front fender crest, headlight -->
      <g id="car-cockpit" />    <!-- raked windshield, side window, door seam, air scoop -->
      <g id="car-brake" />      <!-- minimal rear tail edge cue -->
    </g>
    <g id="car-wheel-rear" />   <!-- exact <circle cx="97" cy="84.5" r="33.5"> -->
    <g id="car-wheel-front" />  <!-- exact <circle cx="301" cy="84.5" r="33.5"> -->
  </g>
</svg>
```

### Animation Compatibility Checklist
- **Independent wheel spin:** `#car-wheel-rear` and `#car-wheel-front` contain exact circular geometry with explicit `svgOrigin` pivots `(97, 84.5)` and `(301, 84.5)` so rotation has zero wobble.
- **Suspension / pitch / ignition:** `#car-body` wraps `#car-nose`, `#car-cockpit`, and `#car-brake`, allowing subtle pitch (`-1.4°` acceleration, `+1.6°` braking, micro-tremor ignition) independently of the grounded wheels.
- **MotionPath alignment:** Outer `#master-car` transforms align `x = 199` (mid-wheelbase) and `y = 118` (tire contact line) cleanly onto the continuous road curve.
- **Stroke drawing:** `#car-body` and `#car-nose` silhouettes use continuous clean Bezier paths compatible with `stroke-dashoffset` reveals.

---

## 5. Reference Image Prompt Requirements (Ready for Phase 02 Approval)

When generating the master reference image in Phase 02 (only **after** user approval), require:

1. Exact **pure flat side profile**, facing **right**, perfectly level wheels on a horizontal imaginary line.
2. **Classic 1960s–1970s endurance racing prototype silhouette** (unbranded, sleek low teardrop cockpit, sweeping front/rear fenders, subtle tapered Kamm tail).
3. **Minimal monochrome continuous black ink line-art** on a **pure white background**.
4. **Uniform clean vector-like stroke weight**, zero shading, zero hatching, zero gradients, zero drop shadows.
5. **No driver, no text, no numbers, no logos, no road, no background objects.**
6. **Whole car comfortably centered with generous white margin** on all 4 sides (no clipped nose or tail).

*Reminder: The generated image serves strictly as the **proportion reference** to reconstruct clean hand-authored modular SVG paths — never auto-traced blindly into production (`AGENTS.md` §8).*
