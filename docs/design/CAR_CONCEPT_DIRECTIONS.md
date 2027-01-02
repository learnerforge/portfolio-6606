# Vintage Racing Car Concept Directions — portfolio-6606

> **Phase:** 02 — Master Vintage Racing Car Design & Reference Generation (Preparation Only)  
> **Inspiration:** 1970–1971 Porsche 917K (*Kurzheck* / short-tail) era proportions — reimagined as an **original, unbranded** endurance prototype.  
> **Target Coordinate System:** `viewBox="0 0 400 140"`, strict orthographic side profile facing right (`+X`).  
> **Status:** Prompt & concept evaluation complete — **no image or SVG generated yet.**

---

## 1. Shared Proportional DNA (Locked Across All Three Directions)

All three concept directions strictly share the same geometric envelope derived from [`MASTER_CAR_SPECIFICATION.md`](MASTER_CAR_SPECIFICATION.md) and benchmarked against historical 917K ratios ([Wikipedia — Porsche 917](https://en.wikipedia.org/wiki/Porsche_917): `L = 4,120 mm`, `WB = 2,300 mm`, `H = 940 mm`):

| Measurement | 917K Benchmark | `400 × 140` Target Grid |
| --- | --- | --- |
| Length-to-height ratio (`L / H`) | `4.38 : 1` | `4.19–4.40 : 1` (`L = 352`, `H = 80–84`, `y_roof = 32–36`) |
| Wheelbase-to-length (`WB / L`) | `0.558` | `0.568` (`WB = 200`, rear `x = 96`, front `x = 296`) |
| Front overhang | Short, plunging nose | `~80` units (`x: 296 → 376`) |
| Rear overhang | Compact Kurzheck tail | `~72` units (`x: 24 → 96`) |
| Ground baseline (`y_ground`) | Level tire contact | `y = 116` (`r_front = 22`, `r_rear = 23`) |
| Cabin peak | Low teardrop canopy | `x ≈ 190–215`, ultra-low reclined cockpit stance |

**Non-negotiable invariants:** Strict `0°` side profile, pure monochrome black lines on flat white/transparent ground, **no** Porsche logo/crest/livery/numbers/driver/text/road/shading/gradients.

---

## 2. Three Distinct Concept Directions

### Direction A — Pure Minimalist Technical Outline *(Recommended)*
- **Visual character:** Crisp, disciplined orthographic ink line-art inspired by museum-grade automotive specification plates. Uses a clean **two-weight stroke hierarchy**:
  - Primary silhouette, wheel arches, outer tires (`1.75–2.0px` on `400 × 140`).
  - Secondary structural lines: teardrop window aperture, minimal door/sill seam, gentle nose intake hint, clean 5-spoke/center-lock wheel circles (`1.0–1.25px`).
- **Path economy:** ~12–18 clean cubic Bezier segments + exact circles for wheels.
- **Strengths:** Highest recognizability at both hero (`180px`) and mobile (`72px`) widths; cleanest separation into all 9 controllable SVG groups; effortless GSAP `stroke-dashoffset`, wheel spin, and chassis pitch animation; timeless editorial pairing with Swiss typography.
- **Weaknesses:** Less "sketchy warmth" than fine-art pen drawing; relies on **exact** curve quality — minor proportional errors show immediately.

### Direction B — Detailed Vintage Automotive Engineering Illustration
- **Visual character:** Richer classic technical manual / patent-drawing aesthetic with finer internal lines (louvers, headlight glass seam, panel gaps, suspension arm hint inside arch, denser wheel spokes, rear grille linework, slight double-line trim).
- **Path economy:** ~45–90+ paths (high manual reconstruction effort).
- **Strengths:** Visually impressive at large desktop hero zoom; communicates deep mechanical heritage.
- **Weaknesses:** Clutters and aliases badly below `110px` wide (mobile); brittle during GSAP stroke reveals and transforms; high risk of visual competition with nearby editorial typography; significantly increases SVG byte size and manual Bezier labor.

### Direction C — Ultra-Clean Continuous-Line Racing Car
- **Visual character:** Single (or near-single) unbroken monoline stroke looping fluidly from rear tail over roof, hood, front wheel arch, sill, and rear wheel arch in one sculptural gesture.
- **Path economy:** ~1–4 fluid paths (minimalist signature motif).
- **Strengths:** Striking poetic elegance; ultra-tiny SVG payload (`< 2 KB`); iconic for static logo marks or `stroke-dashoffset` draw-in intro animations.
- **Weaknesses:** **Conflicts directly with independent mechanical animation** — unbroken continuous paths make true circular wheel rotation (`#car-wheel-front` / `#car-wheel-rear`), independent `#car-nose` / `#car-body` pitch, and `#car-brake` cues awkward or impossible without breaking the continuous-line illusion; tends to look stylized/abstract rather than precision-engineered at a glance.

---

## 3. Comparative Evaluation Matrix

| Criterion | Direction A (Minimalist Technical Outline) | Direction B (Detailed Engineering) | Direction C (Continuous Single-Line) |
| --- | :---: | :---: | :---: |
| Silhouette recognizability (917K spirit) | **5 / 5** | 5 / 5 | 3.5 / 5 |
| SVG reconstruction difficulty (manual clean paths) | **5 / 5** *(low complexity, high precision)* | 2 / 5 *(laborious, many tiny paths)* | 4 / 5 *(easy draw, hard rig)* |
| Animation suitability (9 modular GSAP groups) | **5 / 5** | 2.5 / 5 | 2 / 5 *(wheels can't spin cleanly)* |
| Small-screen readability (`72px–92px` mobile) | **5 / 5** | 2 / 5 *(muddies/aliases)* | 4 / 5 |
| Visual consistency across states | **5 / 5** | 3 / 5 | 4 / 5 |
| Editorial monochrome line-art quality | **5 / 5** | 4 / 5 | 4.5 / 5 |
| **Total (out of 30)** | **30 / 30** | **18.5 / 30** | **22 / 30** |

---

## 4. Final Recommendation

**Recommend Direction A — Pure Minimalist Technical Outline** (with a subtle touch of Direction C's smooth tangent continuity on the outer roofline-to-tail contour).

### Technical Reasoning
1. **Perfect rig compatibility:** Cleanly decomposes into all 9 target SVG groups (`master-car`, `car-body`, `car-nose`, `car-cockpit`, `car-underbody`, `car-exhaust`, `car-wheel-front`, `car-wheel-rear`, `car-brake`) with exact circular wheel pivots for wobble-free GSAP rotation.
2. **Scale resilience:** Remains razor-sharp and unmistakably endurance-racer at `180px` desktop down to `72px` mobile without collapsing fine louvers into grey noise.
3. **Editorial harmony:** Matches the restraint of [`VISUAL_IDENTITY.md`](VISUAL_IDENTITY.md) and [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) — never steals attention from project evidence and typography.
4. **Performance & maintainability:** Easily stays well under the `≤ 8 KB` raw SVG budget in [`../architecture/ASSET_PIPELINE.md`](../architecture/ASSET_PIPELINE.md).
