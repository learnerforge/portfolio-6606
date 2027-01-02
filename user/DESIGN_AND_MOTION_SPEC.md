# Design & Motion Specification — `portfolio-6606`

> **Purpose:** Consolidated engineering contract for the vintage racing car, SVG rig, continuous road, 10 motion states, typography, color system, layout, responsive rules, and accessibility.  
> **Deep Reference Docs:** [`VISUAL_IDENTITY.md`](../docs/design/VISUAL_IDENTITY.md) · [`DESIGN_SYSTEM.md`](../docs/design/DESIGN_SYSTEM.md) · [`MASTER_CAR_SPECIFICATION.md`](../docs/design/MASTER_CAR_SPECIFICATION.md) · [`ROAD_SYSTEM.md`](../docs/architecture/ROAD_SYSTEM.md) · [`ANIMATION_ENGINE.md`](../docs/architecture/ANIMATION_ENGINE.md) · [`STORYBOARD.md`](../docs/animation/STORYBOARD.md) · [`MOTION_SPECIFICATIONS.md`](../docs/animation/MOTION_SPECIFICATIONS.md)

---

## 1. Car Identity & Canonical Proportions

- **Inspiration:** 1970–1971 Porsche 917K (*Kurzheck* / short-tail) era endurance prototype — **original & unbranded** (no Porsche badge, livery, number, driver, text, or road baked into the artwork).
- **View:** Strict orthographic **2D side elevation facing right (`+X`)**, zero perspective, zero opposite-side wheels.
- **Canonical SVG Grid:** `viewBox="0 0 400 140"` (`L = 352.0` units `x: 24.0 → 376.0`, derived via uniform scale `s = 352 / 1083 = 0.325023` from `reference-media/master-car-ref-01.jpg`).
  - **Wheelbase:** `204.0` units (`WB/L = 0.580`), rear axle **`(97, 84.5)`**, front axle **`(301, 84.5)`**.
  - **Collinear axle invariant:** `y_front === y_rear === 84.5` (exact horizontal axis).
  - **Equal circular wheels:** `r_front = r_rear = 33.5` (`d = 67.0`), bottom tangent on exact **`y_ground = 118.0`**.
  - **Height envelope:** `y_roof = 22.4` → `H = 95.6` (`L/H = 3.68 : 1`, faithfully matching `master-car-ref-01.jpg`).
  - **Reference normalization note:** `REF-CAR-01` (`master-car-ref-01.jpg`) measured `WB/L = 0.578`, exact `0 px` tire-bottom delta, and a minor `~6%` raster width delta between drawn rear (`107.5 px` radius) and front (`101.0 px` radius) wheels. Manual SVG reconstruction normalizes both wheels to exact equal `<circle r="33.5">` on `y = 84.5`.

## 2. Mandatory 9-Group SVG Hierarchy

```xml
<svg viewBox="0 0 400 140" fill="none" aria-hidden="true" focusable="false">
  <g id="master-car">         <!-- MotionPath position, autoRotate, drift slip -->
    <g id="car-exhaust" />    <!-- 1–3 dashed trail strokes behind rear tail -->
    <g id="car-underbody" />  <!-- flat minimal floor/contact hairline at y=118 -->
    <g id="car-body">         <!-- central hull, roof arch, rear haunch, sill -->
      <g id="car-nose" />     <!-- rounded plunging nose, front fender crest, headlight -->
      <g id="car-cockpit" />  <!-- raked windshield, side window, door seam, air scoop -->
      <g id="car-brake" />    <!-- minimal tail edge indicator stroke -->
    </g>
    <g id="car-wheel-rear" /> <!-- exact <circle cx="97" cy="84.5" r="33.5"> + rim + 5 ticks -->
    <g id="car-wheel-front" /><!-- exact <circle cx="301" cy="84.5" r="33.5"> + rim + 5 ticks -->
  </g>
</svg>
```

- **Wheel pivot rule:** Rotation strictly uses geometric centers **`(97, 84.5)`** and **`(301, 84.5)`** via GSAP `svgOrigin` — zero wobble.
- **Line weights:** Primary silhouette & tires `1.75px` (`--stroke-car-primary`); interior details `1.1px` (`--stroke-car-detail`); `stroke-linecap: round`, `stroke-linejoin: round`.

---

## 3. Continuous Road Architecture

- **Single unified spine:** Exactly one `<path id="road-centerline">` beginning with a single `M` command connecting Stage 0/1 (`hero`) through Stage 7 (`contact`). No disconnected tracks.
- **DOM-anchored coordinates:** Built dynamically by `src/motion/roadGeometry.ts` from `[data-road-anchor]` section rects relative to `.journey-wrapper`.
- **Invariants:** Strictly monotonic Y progression (`y[i+1] > y[i]`), `C1`-continuous cubic Bezier tangents, all coordinates finite and inside `[0, width] × [0, height]`.
- **Section transformations:** Starting grid (`hero`) → sweeping S-curve (`about`) → widened alternating sector bays (`featured-work`) → tight chicane (`lab-builds`) → parallel pit-lane merge (`collaborations`) → telemetry straight (`capabilities`) → checkered finish (`contact`).

---

## 4. Animation State Machine & Scroll Flow

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> EngineIgnition: Initial load (one-shot, 0.65–0.9s)
  EngineIgnition --> Idle: Settle
  Idle --> Acceleration: Scroll down exits hero
  Acceleration --> Turning: Enter About S-curve
  Turning --> Braking: Approach Featured Work
  Braking --> Cornering: Enter Sector Bays
  Cornering --> GearShifting: Between Tier 1 cards
  GearShifting --> Cornering: Next Sector Bay
  Cornering --> Drifting: Enter Lab Builds chicane (desktop >=1024px)
  Drifting --> PitStop: Enter Collaborations pit lane
  PitStop --> Acceleration: Telemetry straight
  Acceleration --> FinalLap: Final ~15% scroll
  FinalLap --> Braking: Finish bay approach
  Braking --> Idle: Parked at Contact finish line
```

*Full 9-field engineering specifications (initial state, trigger, duration, easing, movement, completion, reverse behavior, reduced-motion, performance) live in [`MOTION_SPECIFICATIONS.md`](../docs/animation/MOTION_SPECIFICATIONS.md).*

### Scroll & Reverse-Scroll Behavior
- **Native scroll only:** Zero wheel/touch hijacking or virtual scroll containers.
- **Bidirectional determinism:** Every progress-linked transform uses GSAP `ScrollTrigger` `scrub` + `MotionPathPlugin` + monotonic arc-length wheel rotation:
  $$\theta_{\text{wheel}}(p) = \frac{p \cdot L_{\text{road}}}{r_{\text{wheel}}} \cdot \frac{180^\circ}{\pi}$$
- Scrolling upward reverses road progress, car orientation, wheel rotation, pitch envelopes, and pit-lane unmerge symmetrically.
- **Zero idle JS loops:** Once the one-shot `Engine ignition` finishes, CPU/GPU draw is zero whenever the user stops scrolling.

---

## 5. Responsive, Mobile & Reduced-Motion Rules

| Viewport Mode | Breakpoint | Layout & Road | Motion Level |
| --- | --- | --- | --- |
| Desktop | `≥ 1366px` | Max container `1280–1360px`, full asymmetric curves & sector bays | All 10 states (incl. subtle `drifting` slip `+4°–7°`) |
| Laptop | `1024px–1365px` | Full asymmetric layout, calibrated curve amplitude | All 10 states |
| Tablet | `768px–1023px` | 1–2 columns, gentler curves | Simplified (no `drifting` slip) |
| Mobile Portrait | `< 600px` | Single column, left-margin vertical rail (`padding-left >= 2.5rem`) | Smooth vertical rail glide + wheel rotation |
| Mobile Landscape | `600px–767px` | Compact hero height, slim vertical rail | Smooth vertical rail glide + wheel rotation |
| Reduced Motion | `(prefers-reduced-motion: reduce)` | Complete continuous road & parked car visible statically | Zero scroll scrubs, zero ignition tremor, zero drift |

---

## 6. Color, Typography & Layout System

- **Palette (`PENDING DECISION PD-02`):** Light Editorial default (`#F8F8F6` ground, `#FFFFFF` card surface, `#111111` primary ink, `#444444` body ink, `#6B6B6B` muted ink, `#D8D8D4` hairlines, `#9A9A96` road centerline). Dark Matte alternative (`#0D0D0D` / `#F2F2EE`).
- **Accent (`PENDING DECISION PD-03`):** None by default; optional single restrained cue (`#B8292F`) strictly for `braking`/`ignition`.
- **Typography:** Editorial neo-grotesk sans (`clamp` scale: hero `2.5–5.25rem`, `h2` `1.75–2.75rem`, body `1rem`, line-height `1.65`, measure `≤ 65ch`) + crisp tabular monospace (`11px–12px` labels/markers). Exact font delivery (`system` vs self-hosted WOFF2) marked `PENDING DECISION`.
- **Interaction Principles:** Skip link first; visible `2px` `:focus-visible` outline (`3px` offset); zero text obscured by SVG (`z-index: 10` content above `z-index: 1–2` decorative `pointer-events: none` SVGs); zero drop shadows or neon glows.
