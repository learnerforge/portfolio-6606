# Master Car Generation Prompt — Google Flow

> **Stage:** **B — Visual Asset Preparation**  
> **Selected Direction:** **Direction A — Pure Minimalist Technical Outline** (see [`CAR_CONCEPT_DIRECTIONS.md`](CAR_CONCEPT_DIRECTIONS.md))  
> **Current Status:** Prompt approved and Candidate 01 generated locally at gitignored `reference-media/master-car-ref-01.jpg` (`1344 × 756` JPEG, not tracked on GitHub). Evaluated in [`CAR_REFERENCE_EVALUATION.md`](CAR_REFERENCE_EVALUATION.md) (`7/7` hard gates `PASS`, `28.5/30`). **Awaiting owner `PD-01` sign-off** to lock Candidate 01 for Stage C SVG reconstruction (or generate an additional Google Flow candidate).

---

## 1. Primary Google Flow Prompt (Direction A — Recommended)

```text
CRITICAL GEOMETRY CONSTRAINT: Show the vehicle as a perfectly orthographic 2D side elevation. Both wheels must be complete, circular, and visible without perspective distortion. The front and rear wheel centers must lie on exactly the same horizontal axis. The entire vehicle must fit inside the image. No visible opposite-side wheels. No three-quarter perspective. No camera angle. No artistic reinterpretation of the vehicle proportions.

Minimalist monochrome technical line-art illustration of an original 1970s European endurance racing sports prototype car inspired by classic short-tail Le Mans silhouettes. Strict flat orthographic 2D side elevation, facing right, perfectly level on a horizontal baseline. Long ultra-low aerodynamic body with a softly rounded plunging front nose, high sweeping front and rear wheel arches, low raked teardrop cockpit canopy with clean side-window outline, and a compact tapered short-tail rear deck. Two complete, exact circular racing wheels of equal outer diameter centered on one exact horizontal axle line, with minimal geometric inner rims and five simple spoke ticks each; balanced compact wheelbase. Drawn exclusively with crisp, clean, uniform vector-like solid black ink outlines on a pure flat white background: slightly heavier weight for the outer silhouette and tires, slightly finer weight for cockpit glass, subtle door seam, and wheel rim geometry. Generous blank white margin on all four sides, entire vehicle centered and fully unclipped. Editorial Swiss motorsport design plate aesthetic, mechanical precision, timeless simplicity, maximum readability when scaled down small. No shading, no gradients, no fills, no hatching, no shadows, no texture, no road, no ground line scenery, no driver, no text, no numbers, no logos, no brand emblems, no racing stripes, no livery.
```

---

## 2. Negative Prompt / Explicit Exclusions

```text
opposite-side wheels, far-side tires, visible back-side wheels, camera angle, elevated viewpoint, low-angle shot, isometric view, three-quarter view, perspective distortion, vanishing point, tilted angle, facing left, offset axle heights, uneven wheel centers, artistic reinterpretation, stylized proportions, photorealistic, 3D render, CGI, cartoon, comic, anime, cel shading, gradients, solid black fills, drop shadow, cast shadow, ground reflection, cross-hatching, stippling, sketch scribbles, rough pencil texture, neon colors, color accents, chrome highlights, lens flare, motion blur, smoke, exhaust flames, speed lines, driver, helmet, passenger, road, asphalt, racetrack, trees, sky, background scenery, racing numbers, roundels, sponsor decals, Porsche logo, text, watermark, signature, frame border, cropped nose, cropped tail, distorted wheels, oval tires, oversized cartoon wheels, modern F1 car, open-wheel car, sedan, SUV, street supercar
```

---

## 3. Alternate Prompt Variants (For Comparison Only — Not Selected)

### Variant B — Detailed Vintage Engineering Illustration
*(Use only if owner explicitly prefers richer manual line density over Direction A)*
```text
Classic vintage automotive engineering line drawing of an original 1970s short-tail endurance racing coupe, strict orthographic side profile facing right, pure black fine ink lines on flat white background. Includes detailed body panel gaps, wheel arch vents, subtle headlight housing seam, multi-spoke racing rims, cockpit glass outline, and minimal rear deck duct geometry. Zero shading, zero cross-hatching, zero fills, zero text, zero numbers, zero logos, zero driver, zero background or road. Centered with generous white margins.
```

### Variant C — Ultra-Clean Continuous-Line Racing Car
*(Use only as inspiration for smooth roofline curvature — not recommended as primary rig reference)*
```text
Ultra-minimal single continuous black ink line drawing forming the side profile of a classic 1970s short-tail endurance racing prototype facing right on a pure white background. Smooth fluid unbroken Bezier sweep from tapered rear tail over low teardrop canopy down to rounded front nose and simple circular wheel hints. Zero shading, zero texture, zero text, zero numbers, zero logos, zero driver, zero background. Centered with wide white margins.
```

---

## 4. Target Reference-Image Specifications

| Parameter | Requirement |
| --- | --- |
| Aspect ratio | **`3 : 1` or `20 : 7`** (closely matching `400 × 140` viewBox = `2.86 : 1`; if Google Flow only supports `16 : 9`, keep generous top/bottom white margins and crop cleanly without distorting aspect ratio) |
| Resolution | High-resolution PNG (`≥ 1920 × 672` or `16 : 9` `≥ 1920 × 1080` before non-distorting crop) |
| Background | Pure flat `#FFFFFF` white (no paper grain, no grey vignette) |
| Stroke color | Solid `#000000` / `#111111` ink |
| Safe margin | At least `10%–12%` empty white padding around nose, tail, roof, and tire bottoms |
| Wheel levelness | Both front and rear tire bottoms sit on the exact same horizontal `y` line (`±1 px`) |
| Orientation | Strictly facing **right (`+X`)** |
| Storage rule | Save raw generated output **only** inside gitignored `reference-media/` — never inside `src/` or `public/` ([`../architecture/ASSET_PIPELINE.md`](../architecture/ASSET_PIPELINE.md)) |

---

## 5. Planned SVG Group Decomposition (Manual Reconstruction After Approval)

The generated master image is **strictly a proportional reference**. Never auto-trace it directly into production. Phase 02+ manual SVG reconstruction will organize the paths into these 9 independently controllable groups:

| Group ID | Contained Geometry | Primary GSAP Controls |
| --- | --- | --- |
| `master-car` | Root wrapper containing all vehicle sub-groups | `MotionPathPlugin` position + road tangent `autoRotate` + subtle drift slip |
| `car-body` | Main central hull, sweeping rear haunch, roof arch, sill line | Pitch tilt (`acceleration`/`braking`), ignition micro-tremor, reveal stroke |
| `car-nose` | Rounded low front overhang, front fender crest, minimal intake lip | Co-moves with `car-body` (isolated for crisp path control & clean hover/state tuning) |
| `car-cockpit` | Raked windshield curve, teardrop side window outline, door seam hint | Inherits body transform; optional crisp subtle stroke draw |
| `car-underbody` | Minimal flat horizontal floor/shadow hairline beneath sill | Subtle `scaleX` / `opacity` grounding cue during braking & pitch |
| `car-exhaust` | 1–3 minimalist dashed trail lines trailing left behind rear deck | `stroke-dashoffset`, `opacity` (`ignition`, `acceleration`, `gear-shifting`) |
| `car-wheel-front` | Exact circular front tire + inner rim + 5 subtle spoke ticks | `rotation` around exact geometric center `(x_f, y_f)` coupled to arc length |
| `car-wheel-rear` | Exact circular rear tire (equal outer radius, collinear axle `y = 94`) + rim + 5 spoke ticks | `rotation` around exact geometric center `(x_r, y_r)` coupled to arc length |
| `car-brake` | Minimal tail-end indicator stroke on rear edge | `opacity` (and optional approved accent) during `braking` / `pit-stop` |

*(Note: This refines the earlier 7-group sketch in `MASTER_CAR_SPECIFICATION.md` by splitting `#car-chassis` into `#car-body` + `#car-nose` for explicit independent control.)*

---

## 6. Reference Consistency Contract for Future Animations

Once **one** generated image passes [`CAR_REFERENCE_EVALUATION.md`](CAR_REFERENCE_EVALUATION.md), it becomes the **immutable master reference**. Every future asset, motion study, or animation state must preserve:

1. Body length & roof height ratio (`~4.19–4.40 : 1`)
2. Wheelbase (`~56%–58%` of body length)
3. Exact front & rear wheel diameters and axle positions
4. Low teardrop cockpit placement and windshield rake
5. Rounded nose overhang and compact Kurzheck rear tail
6. Stroke-weight ratio and zero-decoration monochrome restraint
