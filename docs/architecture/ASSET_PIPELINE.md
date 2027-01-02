# Asset Pipeline Architecture — portfolio-6606

> **Purpose:** Define strict separation, provenance tracking, SVG reconstruction, optimization, and licensing rules for all visual assets per [`AGENTS.md`](../../AGENTS.md) §8.  
> **Phase 00 Constraint:** No car illustrations or reference videos are created or bundled in this phase.

---

## 1. Directory Separation Rule

```text
(outside repository OR gitignored)
reference-media/                 # Raw videos, sketches, style frames, AI refs
  ├── videos/                    # *.mp4 / *.mov / *.webm (NEVER committed)
  ├── frames/                    # Selective FFmpeg extractions (NEVER committed)
  └── provenance.md              # Notes on origin, rights, and design reference

(tracked inside repository — production only)
src/assets/                      # Processed source SVGs imported by Astro
src/components/visual/           # Clean inline SVG rig components (MasterCar, MasterRoad)
public/                          # Minimal static files (favicon.svg, robots.txt)
```

`.gitignore` blocks `reference-media/`, `raw-assets/`, `*.mp4`, `*.mov`, `*.avi`, `*.mkv`, `*.webm`, `*.psd`, `*.ai`, and `*.blend` so raw reference material cannot enter Git or production bundles accidentally.

---

## 2. Vector Reconstruction Workflow (Not Auto-Tracing)

```text
[Approved Reference Concept / Video]
          │
          ▼  (Only if motion study is needed — FFmpeg offline)
[Selected Keyframes (5–15 PNGs max, never full frame dumps)]
          │
          ▼  (Optional offline measurement — OpenCV / grid overlay)
[Proportional Spec: wheelbase, roofline, overhang, wheel radius, stroke ratio]
          │
          ▼  (Hand-authored Bezier / optional Inkscape cleanup)
[Modular Canonical Vector Rig — MasterCar SVG]
          │
          ▼  (Strip editor metadata, round coords, verify viewBox & stroke tokens)
[Optimized Production Inline SVG Component]
```

### Why Auto-Tracing Every Frame Is Prohibited
- Produces thousands of noisy path nodes and inconsistent stroke weights.
- Breaks recognizability of the classic endurance racing car across frames.
- Inflates HTML/SVG payload and degrades scroll animation FPS.
- Cannot drive independent wheel rotation, chassis pitch, or subtle state transforms.

---

## 3. Canonical Car Rig Specification (Target Structure for Stage C)

Single `<svg viewBox="0 0 400 140">` / `<g id="master-car">` with consistent internal coordinate space (see [`../../user/DESIGN_AND_MOTION_SPEC.md`](../../user/DESIGN_AND_MOTION_SPEC.md)):

| Group ID | Contents | Animatable Properties |
| --- | --- | --- |
| `#master-car` | Root wrapper for complete rig | `MotionPathPlugin` position, `autoRotate`, drift slip |
| `#car-body` | Main central hull, roofline, rear haunch, sill line | `transform` (pitch, suspension bounce, micro-tremor) |
| `#car-nose` | Rounded plunging front overhang & front fender crest | Isolated path control co-moving with `#car-body` |
| `#car-cockpit` | Raked windshield line, teardrop side glass, door seam | Inherits `#car-body` transform |
| `#car-wheel-front` | Exact `<circle cx="301" cy="84.5" r="33.5">` + rim + 5 ticks | `rotation` around exact center `(301, 84.5)` |
| `#car-wheel-rear` | Exact `<circle cx="97" cy="84.5" r="33.5">` + rim + 5 ticks | `rotation` around exact center `(97, 84.5)` |
| `#car-underbody` | Minimal flat ground/contact hairline | `scaleX` / `opacity` subtly tied to braking/pitch |
| `#car-exhaust` | 1–3 minimalist speed/ignition exhaust pulse strokes | `stroke-dashoffset`, `opacity` |
| `#car-brake` | Optional minimal tail/brake indicator | `opacity` during `braking` / `pit-stop` |

---

## 4. SVG Quality & Optimization Rules

- **Stroke Discipline:** Use unified CSS variables (`--stroke-car`, `--stroke-road`, `--stroke-hairline`), `fill="none"` for pure outline paths, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Precision:** Round path coordinates to 1–2 decimal places; eliminate duplicate anchors and hidden clip-paths.
- **Metadata Hygiene:** Strip `inkscape:*`, `sodipodi:*`, comments, and unused `<defs>`.
- **Accessibility:** Mark purely decorative SVGs `aria-hidden="true"` and `focusable="false"`. Provide accessible text alternatives in semantic HTML surrounding the artwork.
- **Target Budgets (to measure in Phase 02/07):**
  - Master car inline SVG: concise clean vector paths (target **≤ 8 KB** raw / **≤ 3 KB** gzipped).
  - Road markup: generated dynamically from compact anchor descriptors (minimal static HTML overhead).

---

## 5. Provenance & Licensing Log (Template for Phase 02+)

Every asset entering `src/assets/`, `src/components/visual/`, or `public/` must be logged with:

| Asset | Purpose | Author / Origin | Tool Used | License | Date Added |
| --- | --- | --- | --- | --- | --- |
| `favicon.svg` | Browser tab monochrome mark | Original vector (`portfolio-6606`) | Planned Phase 02 | Repo license (TBD) | Pending |
| `MasterCar.astro` | Canonical vintage endurance car SVG | Original vector (`portfolio-6606`) | Hand-authored / optional Inkscape | Repo license (TBD) | Pending |
| `MasterRoad.astro` | Continuous transforming road SVG | Code-generated TypeScript geometry | Astro + TS | Repo license (TBD) | Pending |

*(Note: No repo `LICENSE` file exists yet — recommend confirming MIT or preferred license with owner in Phase 01.)*
