# Master Racing Car Design Specification — portfolio-6606

> **Phase:** 01A — Master Car Blueprint (Specification Only)  
> **Constraint:** No reference image or SVG artwork is generated in this phase. This document defines exact visual and geometric constraints required before generating or authoring the master car asset in Phase 02.

---

## 1. Design Identity

- **Archetype:** Classic 1960s–early 1970s endurance sports-prototype racing automobile (original composite silhouette inspired by the era — *not* an exact trademarked replica of any single manufacturer).
- **View Angle:** **Strict orthographic side profile (`0°` pitch, `0°` yaw)**, facing **right (`+X`)** on a perfectly horizontal ground baseline.
- **Why Strict Side Profile:**
  - Cleanest symmetry for MotionPath alignment and wheel rotation around exact circular centers.
  - Instantly recognizable even at small mobile scale (`72px–92px` wide).
  - Supports deterministic pitch (`±1.5°` braking/acceleration) and subtle slip-angle offsets without perspective distortion.

---

## 2. Locked Proportional Geometry

Recommended normalized design grid: **`viewBox="0 0 400 140"`** (car length spans `x = 24` to `x = 376` → `352` units total, leaving clean padding inside the canvas for subtle exhaust strokes & rotation pivots).

| Feature | Target Proportion | Grid Reference (`400 × 140`) | Rationale |
| --- | --- | --- | --- |
| Overall body length (`L`) | `1.00 × L` | `352` units (`x: 24 → 376`) | Balanced horizontal reading weight |
| Overall roof height (`H`) | `~0.24 × L` | `~84` units (`y: 32 → 116`) | Classic ~`4.2 : 1` endurance ratio |
| Ground baseline (`y_ground`) | Tire bottom tangent | `y = 116` | Exact contact point for road/wheel alignment |
| Ground clearance (underbody) | `~0.04 × L` | `~14` units (`y = 102`) | Low racing stance without clipping road line |
| Wheelbase (`WB`) | `~0.57 × L` | `~200` units | Matches GT40 / 330 P4 / 917K zone |
| Front axle center (`x_f`) | `~0.76` from rear | `x = 296, y = 94` (right-facing) | Short poised nose overhang (`~80` units); collinear with rear axle |
| Rear axle center (`x_r`) | `~0.20` from rear | `x = 96, y = 94` | Muscular rear overhang (`~72` units); exact same `y = 94` axis as front axle |
| Front tire outer radius (`r_f`) | `~22` units (`d = 44`) | Center `(296, 94)`, bottom `y = 116` | Exact circular pivot for wobble-free rotation |
| Rear tire outer radius (`r_r`) | `~22` units (`d = 44`) | Center `(96, 94)`, bottom `y = 116` | Equal outer diameter so centers stay collinear at `y = 94` and bottoms share `y = 116` |
| Wheel rim inner radius | `~0.58 × r_outer` | `~13` units | Clean minimal spoked/center-lock hint (4–6 strokes max) |
| Windshield rake | `~60°–65°` from vertical | Smoothly sweeps from hood to roof peak | Signature mid-century aerodynamic flow |
| Cabin peak position | Slightly forward of center | `x ≈ 190–215, y ≈ 32` | Teardrop mid-engine endurance balance |
| Rear deck / tail profile | Gently sweeping slight Kamm-tail drop | `x: 24 → 150` | Classic long-distance speed silhouette |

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

## 4. Reusable SVG Group Architecture (Phase 02 Target)

```xml
<svg viewBox="0 0 400 140" fill="none" aria-hidden="true" focusable="false">
  <g id="master-car">
    <g id="car-exhaust">        <!-- 1–3 optional stroke-dashed lines behind tail -->
    </g>
    <g id="car-underbody">      <!-- flat minimal contact/shadow rule -->
    </g>
    <g id="car-chassis">        <!-- continuous outer silhouette + fender crests -->
      <g id="car-cockpit">      <!-- windshield line + teardrop side glass outline -->
      </g>
      <g id="car-brake">        <!-- minimal rear tail tick (optional accent cue) -->
      </g>
    </g>
    <g id="car-wheel-rear">     <!-- pivot strictly at (96, 94) -->
    </g>
    <g id="car-wheel-front">    <!-- pivot strictly at (296, 94) -->
    </g>
  </g>
</svg>
```

### Animation Compatibility Checklist
- **Independent wheel spin:** `#car-wheel-rear` and `#car-wheel-front` contain exact circular geometry with explicit `svgOrigin` / `transformOrigin` centers so rotation has zero wobble.
- **Suspension / pitch / ignition:** `#car-chassis` wraps `#car-cockpit` and `#car-brake`, allowing subtle pitch (`-1.4°` acceleration, `+1.6°` braking, micro-tremor ignition) independently of the grounded wheels.
- **MotionPath alignment:** Outer `#master-car` transforms align `x = 196` (mid-wheelbase) and `y = 116` (tire contact line) cleanly onto the continuous road curve.
- **Stroke drawing:** `#car-chassis` silhouette uses continuous clean Bezier paths compatible with `stroke-dashoffset` reveals.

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
