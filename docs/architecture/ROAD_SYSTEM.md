# Continuous Road System Specification — portfolio-6606

> **Purpose:** Document the single unified master road architecture required by [`AGENTS.md`](../../AGENTS.md) §6.  
> **Rule:** One continuous road spans from the opening scene to the final contact finish line. Disconnected decorative tracks are prohibited.

---

## 1. Visual Role

The road is both **narrative thread** and **layout spine**:
1. Guides the visitor's reading order from top (`Starting Grid`) to bottom (`Finish Line / Contact`).
2. Transforms seamlessly into section-specific geometry — straightaway, sweeping curve, widened sector bay, chicane, parallel pit lane, and checkered finish.
3. Provides the exact geometric `<path>` followed by the master racing car via `MotionPathPlugin`.
4. Remains legible and unobstructed across every viewport class.

---

## 2. Structural Anatomy (Minimal Monochrome Grammar)

| Element | Description | Stroke Token (to lock in `DESIGN_SYSTEM.md`) |
| --- | --- | --- |
| Primary Spine / Centerline | Continuous `<path id="road-centerline">` used both visually (subtle dashed/solid guide) and mathematically as the MotionPath trajectory | `--stroke-road-center` (neutral grey, subtle dash) |
| Left / Right Road Edges | Optional offset parallel monochrome contours widening gracefully at sector bays and narrowing at transitions | `--stroke-road-edge` (crisp hairline) |
| Sector Markers / Tick Lines | Minimalist hairline ticks (`01`, `02`, `03`...) anchored directly onto the road at major section entries | `--stroke-hairline` |
| Starting Grid / Finish Line | Geometric perpendicular start bar (Stage 0/1) and minimal monochrome checkered finish bar (Stage 7) | `--ink-primary` |

*Exact stroke widths and whether edge rails appear everywhere or flare only around desktop sector bays will be finalized in Phase 03 prototypes and verified visually.*

---

## 3. Section-by-Section Road Transformations

| Stage | Anchor ID (`data-road-anchor`) | Desktop Geometry (≥1024px) | Mobile Geometry (<768px) |
| --- | --- | --- | --- |
| 0–1 | `hero` | Horizontal starting grid bends smoothly downward into left-of-center straightaway | Compact horizontal start tick bends into slim left-margin vertical rail |
| 2 | `about` | Long gentle S-curve sweeping across the editorial principles margin | Straight vertical rail with small horizontal node tick |
| 3 | `featured-work` | Straightaway flares outward into rhythmic **sector bays** alternating sides to frame Tier 1 project cards | Vertical rail with alternating subtle horizontal branch ticks leading into stacked cards |
| 4 | `lab-builds` | Tight **chicane** weave guiding the compact grid of secondary tools & C++ builds | Straightened vertical rail with crisp milestone markers |
| 5 | `collaborations` | Main line branches briefly into a **parallel pit-lane merge** symbolizing upstream + contributor work, then rejoins | Vertical rail with a thin parallel bracket along the collaborative card group |
| 6 | `capabilities` | Clean steady straightaway acting as a telemetry rule beneath grouped technical domains | Continuous clean left rail |
| 7 | `contact` | Smooth deceleration straight culminating in a horizontal **checkered finish / Parc Fermé** bay beside contact links | Rail turns into a clean bottom horizontal finish bar |

---

## 4. DOM-Anchored Coordinate Algorithm

Rather than hardcoding fragile pixel Y-values (which break whenever fonts load or project copy changes):

1. Every section container carries `data-road-anchor="<stage-id>"`.
2. `roadGeometry.ts` measures each anchor relative to the `.journey-wrapper` root element (`getBoundingClientRect()` minus wrapper top/left).
3. Normalized X control points (`0.08` to `0.92` on desktop, constrained to `0.06` safe margin rail on mobile) keep the road **strictly clear of text content boxes**.
4. Adjacent anchors connect via smooth `C` (cubic Bezier) segments ensuring `C1` continuous tangent matching (no sharp unexpected kinks where the car would snap rotation).
5. The SVG `viewBox` updates dynamically to `0 0 <wrapperWidth> <wrapperHeight>`.

### Safe-Zone Reading Rule
- Content blocks declare a maximum reading measure (`max-width: 68ch`–`72ch`) with intentional asymmetric gutters where the road travels.
- On mobile (`< 768px`), the rail sits strictly inside a dedicated left padding gutter (`padding-left >= 2.5rem`) so **zero glyphs ever sit underneath the road or car**.

---

## 6. Actual Implementation (Stage D Complete)

- **Geometry engine:** [`src/motion/roadGeometry.ts`](../../src/motion/roadGeometry.ts) (pure TypeScript, zero external dependencies, deterministic output).
  - Exports: `classifyViewport`, `getViewportProfile`, `buildRoadGeometry`, `STAGE_ORDER`, and typed interfaces (`RoadViewportClass`, `RoadAnchorId`, `RoadAnchorInput`, `RoadConfig`, `RoadViewportProfile`, `RoadPoint`, `RoadGeometryResult`).
  - Viewport profiles: `desktop` (`≥1366px`, `w=44`), `laptop` (`1024–1365px`, `w=40`), `tablet` (`768–1023px`, `w=32`), `mobile-landscape` (`600–767px`, `w=22`), `mobile-portrait` (`<600px`, `w=16`).
  - **True C1 Continuity (Stage D.1 fix):** Each anchor computes a single shared vertical handle magnitude `h_i = round1(min(prevSpan, nextSpan) * curveTension)`, ensuring incoming `B'_{i-1}(1) = 3(P_i - C_{i-1,2}) = (0, 3*h_i)` equals outgoing `B'_i(0) = 3(C_{i,1} - P_i) = (0, 3*h_i)` at every shared interior anchor with zero Y-overshoot and strictly **one `M` command**.
- **Visual component:** [`src/components/visual/MasterRoad.astro`](../../src/components/visual/MasterRoad.astro) (zero React, zero GSAP, zero filters/effects, `aria-hidden="true"`, `pointer-events: none`, `data-road-anchor` + `data-road-progress` markers).
- **Unit tests:** [`tests/unit/roadGeometry.test.mjs`](../../tests/unit/roadGeometry.test.mjs) (`node:test`, zero dependencies) — includes exact incoming/outgoing derivative equality assertions (`ε = 1e-6`), control-point Y-ordering (no overshoot), finite bounds, single-`M`, determinism, and error-rejection tests.
- **Visual inspection:** Rendered via headless Edge at `1440`, `1280`, `768`, `844`, and `390` widths (temporary preview outside repo). All five curves render smoothly with zero kinks or clipping.
- **Known Stage D limitations:**
  1. `MasterRoad.astro` uses default static anchor ratios until Stage F sections supply live DOM `[data-road-anchor]` heights and Stage G adds debounced `ResizeObserver` recalculation.
  2. Visual rendering of `MasterRoad.astro` inside Astro itself is pending Stage E root Astro scaffolding (`astro check` / `astro build` not yet executable at root).
  3. Parallel pit-lane visual branch for `#collaborations` will be layered cleanly in Stage F/G without breaking the single-`M` `#road-centerline` invariant.
