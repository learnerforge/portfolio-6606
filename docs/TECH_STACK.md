# Technology Research & Evaluation — portfolio-6606

> **Scope:** Complete evaluation of all 11 candidate technologies across **runtime**, **motion**, **asset preparation**, and **testing** pipelines, grounded in [`AGENTS.md`](../AGENTS.md) §§7–12.  
> **Note:** No new dependencies were installed during Phase 00. Local availability reflects checks executed on 2027-01-01.

---

## 1. Executive Recommendation

| Layer | Recommended Stack | Local Status (2027-01-01) |
| --- | --- | --- |
| Site Framework | **Astro** (static output) | Node `v26.15.1` / npm `11.21.3` installed; pre-existing untracked `stale-spectrum/` contains `astro: ^7.5.8` |
| Type System | **TypeScript (`strict`)** | Bundled/installed during Phase 01 |
| UI Runtime | **No React in base shell** (defer to optional island only if justified) | Not installed at root |
| Graphics Medium | **Native Inline SVG** + modular CSS | Native browser standard |
| Motion Engine | **GSAP + ScrollTrigger + MotionPathPlugin** | Installed in Phase 01/05; verify exact package license terms at install |
| Reference Frame Extraction | **FFmpeg** (offline/dev-only, never bundled) | `ffmpeg 9.1-full_build` **installed** |
| Frame Analysis / Edge Reference | **OpenCV** (offline/optional Python helper) | Not installed in default Python `3.11.9` |
| Vector Cleanup & Authoring | **Inkscape** (offline/optional authoring tool) | Not installed on `PATH` |
| Browser, Responsive, Scroll & A11y Testing | **Playwright** (+ axe-core integration in QA phase) | Not installed at root |

---

## 2. Runtime & Frontend Technologies

### 2.1 Astro
- **Role:** Static-first site builder, layout/component composition, scoped CSS, SVG handling, asset optimization.
- **Advantages:** Ships zero JavaScript by default; native TypeScript support; clean `.astro` components; straightforward static output (`dist/`) for GitHub Pages/Vercel/Cloudflare; optional island hydration if an interactive widget is later needed.
- **Limitations:** Client-side interactivity uses `<script>` modules rather than stateful hooks — though for imperative GSAP timelines, direct DOM scripting is actually cleaner than React reconciliation.
- **Recommendation:** **ADOPT** as core framework.

### 2.2 React
- **Role:** Optional component runtime for stateful UI islands.
- **Advantages:** Owner has verified experience across `OPP-Track`, `CAMPUS_WEBSITE`, `Roadmaps-generator`, and `NexaSite`; mature ecosystem for complex client state.
- **Limitations:** Adds ~40–45 KB gzipped runtime + hydration work for predominantly static editorial content; virtual DOM updates require extra lifecycle discipline alongside GSAP SVG timelines; conflicts with `AGENTS.md` §9 (*avoid unnecessary client-side JavaScript*).
- **Recommendation:** **DEFER / EXCLUDE from base shell.** Only adopt as a targeted Astro island (`client:visible` / `client:idle`) if a future approved phase adds complex interactive UI that justifies the runtime cost.

### 2.3 TypeScript
- **Role:** Static type safety across content schemas (`src/data/`), road geometry math, car state machine definitions, and Astro component props.
- **Advantages:** Eliminates entire classes of runtime bugs; enforces `VERIFIED` / `USER_CONFIRMATION_REQUIRED` provenance unions so `UNKNOWN` data cannot leak into production markup; zero runtime overhead.
- **Limitations:** Requires strict configuration (`astro check` + `tsc --noEmit`) and clean type definitions for SVG/GSAP references.
- **Recommendation:** **ADOPT** in `strict` mode from Phase 01 onward.

### 2.4 SVG (Scalable Vector Graphics)
- **Role:** Master vintage racing car illustration, continuous transforming road, track markers, minimalist icons.
- **Advantages:** Crisp monochrome line-art at every resolution/DPR; tiny payload compared to raster/video; full DOM access for independent wheel rotation, chassis pitch, stroke-dasharray drawing, and `getTotalLength()`; CSS custom properties keep stroke color/width consistent.
- **Limitations:** Over-complex auto-traced paths inflate DOM size and hurt scroll smoothness; requires hand-cleaned curves, disciplined `viewBox`, and unified stroke tokens.
- **Recommendation:** **ADOPT** as the sole primary visual medium for car and road artwork.

---

## 3. Motion & Choreography Technologies

### 3.5 GSAP (GreenSock Animation Platform)
- **Role:** Core timeline orchestration, easing, transforms, cleanup contexts (`gsap.context()` / `gsap.matchMedia()`).
- **Advantages:** Industry-proven precision; deterministic timeline scrubbing; handles SVG `transformOrigin` cross-browser quirks reliably; clean teardown and responsive media queries including `prefers-reduced-motion`; avoids hand-rolled `requestAnimationFrame` loops.
- **Limitations:** Adds client-side JS bundle weight (must be measured in Phase 05); verify exact license terms in the installed npm package before public launch.
- **Recommendation:** **ADOPT** as primary animation engine.

### 3.6 ScrollTrigger (GSAP Plugin)
- **Role:** Links GSAP timelines directly to native browser scroll position.
- **Advantages:** Seamless bidirectional scrubbing (`scrub: true` or small smoothing value); zero native scroll hijacking; handles resize refreshes and pinned sections safely when used with restraint; integrates with `gsap.matchMedia()`.
- **Limitations:** Excessive pinning, layout-thrashing callbacks, or miscalibrated anchors on dynamic heights can cause jitter; must refresh cleanly after fonts/images load.
- **Recommendation:** **ADOPT** — never hijack native scrolling; prefer minimal pinning and anchor-relative progress.

### 3.7 MotionPathPlugin (GSAP Plugin)
- **Role:** Drives the master car `<g>` precisely along the continuous SVG road `<path>` with automatic tangent rotation.
- **Advantages:** Eliminates manual Bezier math drift between road stroke and car position; built-in `autoRotate` aligns the car with curves and chicanes; supports fractional start/end progress mapped cleanly to bidirectional scroll.
- **Limitations:** Car orientation on vertical mobile roads or tight hairpins requires careful `autoRotate` offset/damping so the silhouette stays legible and never flips awkwardly; simplified mobile path rules are mandatory.
- **Recommendation:** **ADOPT** for desktop/tablet curve following, paired with simplified vertical progression rules on narrow mobile viewports.

---

## 4. Offline Reference & Asset Preparation Tools (Dev-Only — Never Bundled)

### 3.8 FFmpeg
- **Role:** Extract selected reference frames, inspect frame timing/motion arcs, or generate lightweight reference contact sheets from any approved source video (`AGENTS.md` §8).
- **Local Status:** **Installed** (`ffmpeg 9.1-full_build-www.gyan.dev`).
- **Advantages:** Fast, deterministic CLI frame extraction (`-vf fps=...`, `-vf select=...`), lossless PNG export, metadata inspection (`ffprobe`), widely scriptable.
- **Limitations:** Operates on raster video only — never converts video into clean vector architecture; large source videos must remain outside production bundles and gitignored.
- **Recommendation:** **USE OFFLINE ONLY** when reference motion study is needed.

### 3.9 OpenCV (`cv2`)
- **Role:** Optional offline Python analysis of extracted reference frames (edge detection / Canny previews, silhouette stability checks, proportion/angle measurement across frames).
- **Local Status:** Not installed in default Python `3.11.9` environment.
- **Advantages:** Excellent for quantitative analysis of reference motion (wheelbase ratios, cornering pitch/slip angles, edge clarity) when studying a video reference.
- **Limitations:** Auto-contour outputs are noisy and unsuitable for direct production SVG (`AGENTS.md` §8 forbids naive frame-by-frame SVG conversion).
- **Recommendation:** **OPTIONAL OFFLINE TOOL** — install only inside an isolated venv if quantitative frame analysis is actually needed in Phase 02.

### 3.10 Inkscape
- **Role:** Optional vector authoring/cleanup editor for refining the canonical vintage racing car SVG paths, unifying stroke widths, organizing `<g>` rig layers, and simplifying node counts before SVGO optimization.
- **Local Status:** Not installed on `PATH`.
- **Advantages:** Open-source precision Bezier editing, boolean path operations, node simplification, clean plain-SVG export, CLI scriptability.
- **Limitations:** Raw Inkscape exports contain editor metadata (`inkscape:*`, `sodipodi:*`) that must be stripped before committing to `src/`.
- **Recommendation:** **OPTIONAL OFFLINE TOOL** — recommended if manual Bezier refinement is preferred alongside code-authored SVG paths; clean exported SVGs through optimization prior to commit.

---

## 5. Quality Assurance & Testing

### 3.11 Playwright
- **Role:** Automated real-browser verification across desktop, laptop, tablet, mobile portrait, and mobile landscape viewports.
- **Advantages:** Tests real bidirectional scrolling, verifies computed SVG transforms and road alignment, checks zero horizontal overflow, asserts `prefers-reduced-motion: reduce` behavior, captures visual regression screenshots, catches console/page errors, validates links, and integrates cleanly with `@axe-core/playwright` for accessibility audits.
- **Limitations:** Larger dev dependency browser download (dev-only, zero impact on production bundle); screenshot diffs require deterministic fonts/viewport setup.
- **Recommendation:** **ADOPT** (dev dependency only) in Phase 06 alongside unit tests and Lighthouse performance audits.

---

## 6. Explicitly Excluded Technologies

- **Three.js / WebGL / Canvas 3D:** Violates minimal monochrome line-art mandate and `AGENTS.md` §9.
- **Runtime CMS / Backend / Database:** Unnecessary for a static verified portfolio.
- **Heavy CSS UI frameworks / Generic templates:** Undermine bespoke editorial typography and monochrome identity.
- **Frame-by-frame video-to-SVG dumps or bundled `.mp4`/`.webm` hero videos:** Violates `AGENTS.md` §8 & §10.
