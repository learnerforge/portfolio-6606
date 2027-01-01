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

## 5. Continuity Invariants (Automated Unit Test Targets in Phase 03+)

1. Single `<path>` command chain starting with exactly one `M` command (no disconnected sub-paths in `road-centerline`).
2. Strictly monotonic Y progression across anchor nodes (`y[i+1] > y[i]`) ensuring downward scroll always advances forward and upward scroll always reverses backward.
3. All coordinates finite (`Number.isFinite`), within `[0, width] × [0, height]` (zero horizontal overflow).
4. Start anchor connects to top of hero; end anchor terminates precisely at the Contact finish bay.
