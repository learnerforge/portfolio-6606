# Master Car Reference Evaluation Rubric — portfolio-6606

> **Stage:** **B — Visual Asset Preparation**  
> **Usage:** Score every generated reference candidate image against this rubric before approving it as the canonical reference for manual SVG reconstruction (Stage C).  
> **Current Status:** Candidate 01 (`master-car-ref-01.jpg`, stored locally in gitignored `reference-media/` — **not tracked on GitHub**) **APPROVED & LOCKED** as canonical Stage B reference (`7/7` hard gates `PASS`, `28.5/30`). Uniform pixel-to-SVG mapping locked: `s = 352/1083 = 0.325023`, `viewBox="0 0 400 140"`, wheels normalized to exact `<circle r="33.5">` at `(97, 84.5)` and `(301, 84.5)` on `y_ground = 118.0`.

---

## 1. Hard Fail Gates (Any `NO` = Immediate Rejection)

| # | Gate | Requirement | Candidate 01 (`master-car-ref-01.jpg`) |
| --- | --- | --- | --- |
| G1 | Strict orthographic 2D side elevation | Zero 3/4 perspective, zero camera angle, zero artistic reinterpretation of proportions, facing right (`+X`) | **PASS** |
| G2 | Collinear wheel centers & level baseline | Front and rear wheel centers lie on the **exact same horizontal axis** (`y_f === y_r`), and both tire bottoms touch one level horizontal baseline | **PASS** (`rear_y=535`, `front_y=535`, `diff=0 px`) |
| G3 | Complete circular wheels, no opposite-side tires | Both wheels are complete, true circles with identifiable centers and **zero visible opposite-side / far-side wheels** | **PASS** *(minor ~6% raster width delta normalized in SVG)* |
| G4 | Unclipped framing | Entire nose, tail, roof, and wheels visible with generous white margins | **PASS** (`9.7%` L/R, `31.9%` T, `29.1%` B) |
| G5 | Clean background | Pure flat `#FFFFFF` white (no road, scenery, cast shadow, or texture) | **PASS** |
| G6 | Zero forbidden elements | No driver, helmet, text, numbers, logos, Porsche badge, livery, flames, gradients, or color | **PASS** |
| G7 | Pure outline style | No solid black body fills, shading, cross-hatching, or photorealistic rendering | **PASS** |

---

## 2. Scored Quality Criteria (Weight 1–5 Each · Target ≥ 26 / 30)

| Criterion | What to Inspect | Weight / Max | Candidate 01 |
| --- | --- | :---: | :---: |
| **Silhouette & 917K-era spirit** | Low stance, sweeping arches, compact Kurzheck tail, unmistakable endurance racer | 5 | **4.5 / 5** *(`L/H = 3.68:1`; slightly refined to `~4.2:1` in SVG)* |
| **Proportional balance** | Wheelbase `~55%–58%` of length; front overhang sleeker than compact tail; cabin peak balanced | 5 | **4.5 / 5** *(`WB/L = 0.578`)* |
| **Line-weight discipline** | Clean consistent vector-like strokes; subtle outer vs interior hierarchy; crisp joins | 5 | **5 / 5** |
| **SVG reconstruction friendliness** | Smooth logical curves; no chaotic tiny scribbles; clear boundaries for all 9 target `<g>` groups | 5 | **5 / 5** |
| **Small-scale readability** | Still unmistakably a classic endurance racer when zoomed down to **`80px` wide** in viewer | 5 | **5 / 5** |
| **Visual restraint & originality** | Feels bespoke, timeless, editorial, and non-derivative (zero trademarked graphic cues) | 5 | **4.5 / 5** |
| **Total** | | **30** | **28.5 / 30** (`PASS ≥ 26`) |

---

## 3. SVG Reconstruction Readiness Check (Pre-Vectorization)

Before beginning manual SVG reconstruction in Phase 02 execution:

- [ ] Measure pixel coordinates of nose tip, tail tip, roof apex, front/rear axle centers, tire radii, and ground line.
- [ ] Map measured points proportionally onto `viewBox="0 0 400 140"` with **zero** non-uniform aspect distortion.
- [ ] Confirm clean separation plan for all 9 groups:
  `master-car`, `car-body`, `car-nose`, `car-cockpit`, `car-underbody`, `car-exhaust`, `car-wheel-front`, `car-wheel-rear`, `car-brake`.
- [ ] Confirm wheel pivot coordinates `(x_f, y_f)` and `(x_r, y_r)` are integer/clean decimals for wobble-free GSAP `rotation`.
- [ ] Record exact generation metadata (prompt version, model/tool name, date, candidate selected) inside `reference-media/provenance.md` (gitignored).

---

## 4. Known Limitations of AI Reference Generation

1. **Aspect-ratio mismatch:** Many image generators default to `16 : 9` (`1.78 : 1`) or `3 : 2` (`1.5 : 1`), whereas `400 × 140` is `2.86 : 1`. Mitigation: prompt generous top/bottom white margins and crop only whitespace — **never** stretch the car horizontally.
2. **Micro-imperfect wheel circles:** Generated tires are rarely mathematically exact circles. Mitigation: replace wheel artwork with true SVG `<circle>` primitives centered on the measured axles during manual reconstruction.
3. **Subtle line-weight wobble:** Raster generation introduces minor thickness variance. Mitigation: unify stroke weights strictly via CSS tokens (`--stroke-car-primary`, `--stroke-car-detail`).
4. **Accidental brand cues:** Models trained on motorsport photography occasionally hallucinate roundels, stripes, or tiny crests. Mitigation: enforce Hard Fail Gate **G6** and reject/regenerate any tainted output.
5. **No production bundling:** The generated PNG/WEBP stays strictly in gitignored `reference-media/` as a drawing guide; only the clean hand-authored SVG ships to production (`AGENTS.md` §8).

---

## 5. Candidate Log (To Populate After Image Generation Approval)

| Candidate | Date | Tool / Model | Hard Gates | Total Score | Decision | Notes |
| --- | --- | --- | :---: | :---: | :---: | --- |
| `master-car-ref-01.jpg` | 2027-01-01 | `image-generator` (Nano Banana) | **7 / 7 PASS** | **28.5 / 30** | **CANONICAL REFERENCE (Locked — Stage B Complete)** | `1344×756` JPEG in gitignored `reference-media/`. `WB/L = 0.578`, tire bottoms `y=535` (`0 px` delta). Normalized uniformly (`s=0.325023`) to equal `<circle r="33.5">` at `(97, 84.5)` & `(301, 84.5)`, `y_ground = 118.0`. |
