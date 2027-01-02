# Roadmap & Execution Prompts — `portfolio-6606`

> **Purpose:** Complete ordered execution playbook containing self-contained prompts (01–13) mapped cleanly onto Stages A–I in [`../docs/PHASE_TRACKER.md`](../docs/PHASE_TRACKER.md).  
> **Rule:** Execute **one approved prompt at a time**. Never jump ahead or combine unapproved stages.

```mermaid
flowchart TD
  S1["A: 01 Docs Complete"] --> S2["B: 02 Car Ref Verify"]
  S2 --> S3["C: 03 Master SVG"]
  S3 --> S4["D: 04 Road Geometry"]
  S4 --> S5["E: 05 Astro Foundation"]
  S5 --> S6["E: 06 Design Tokens"]
  S6 --> S7["F: 07 Portfolio Content"]
  S7 --> S8["G: 08 GSAP Animation"]
  S8 --> S9["H: 09 Responsive"]
  S9 --> S10["H: 10 Accessibility"]
  S10 --> S11["H: 11 Testing"]
  S11 --> S12["I: 12 Performance"]
  S12 --> S13["I: 13 Deployment"]
```

---

## Prompt 01 — Documentation Completion *(Stage A — Current)*
- **Inputs:** `AGENTS.md`, `README.md`, `docs/*`, git state, `reference-media/`.
- **Outputs:** Complete `user/` handbook (`README.md`, `PROJECT_STATE.md`, `ASSET_REGISTER.md`, `DESIGN_AND_MOTION_SPEC.md`, `ROADMAP_AND_PROMPTS.md`, `EXECUTION_AND_ACCEPTANCE.md`), reconciled `docs/` statuses, Stages A–I `docs/PHASE_TRACKER.md`.
- **Restrictions:** Docs only; zero code, zero SVGs, zero installs, no commit/push before review.
- **Acceptance Criteria:** 0 broken relative links, 0 secret hits, 0 conflicting phase statuses, all pending decisions marked `PENDING DECISION`.

## Prompt 02 — Car Reference Verification *(Stage B)*
- **Inputs:** `reference-media/master-car-ref-01.jpg`, `docs/design/CAR_REFERENCE_EVALUATION.md`, `PD-01`.
- **Outputs:** Final owner sign-off on `REF-CAR-01` (or approved replacement candidate) + locked SVG pixel-to-viewBox measurement sheet.
- **Restrictions:** No production SVG yet; raw images stay gitignored in `reference-media/`.
- **Acceptance Criteria:** `7/7` hard fail gates `PASS`, `≥ 26/30` rubric score, collinear axle baseline confirmed (`0 px` delta).

## Prompt 03 — Master SVG Reconstruction *(Stage C)*
- **Inputs:** Approved `REF-CAR-01`, `user/DESIGN_AND_MOTION_SPEC.md`.
- **Outputs:** Hand-authored modular `MasterCar.astro` / clean SVG (`viewBox="0 0 400 140"`, all 9 required `<g>` IDs) + `public/favicon.svg` + updated `ASSET_REGISTER.md`.
- **Restrictions:** Zero blind auto-tracing; exact `<circle r="22">` wheels on `(96, 94)` and `(296, 94)`; `≤ 8 KB` raw SVG; no baked road/text/driver/fills.
- **Acceptance Criteria:** All 9 group IDs verified, crisp at `80px`–`180px`, `aria-hidden="true"`, visual check passed.

## Prompt 04 — Road Geometry Engine *(Stage D)*
- **Inputs:** `docs/architecture/ROAD_SYSTEM.md`, `user/DESIGN_AND_MOTION_SPEC.md`.
- **Outputs:** `src/motion/roadGeometry.ts` + `src/components/visual/MasterRoad.astro` + unit tests for continuity invariants.
- **Restrictions:** Single continuous `<path>` (one `M` command); no disconnected tracks; zero native scroll hijacking.
- **Acceptance Criteria:** Strictly monotonic Y anchors, finite coords within `[0, width] × [0, height]`, unit tests `PASS` across desktop/tablet/mobile anchor fixtures.

## Prompt 05 — Astro Foundation *(Stage E)*
- **Inputs:** `docs/research/STARTER_AUDIT.md` (Option B), `PD-09`, `PD-11`.
- **Outputs:** Root Astro 7 + `astro/tsconfigs/strict` setup (`package.json`, `astro.config.mjs`, `tsconfig.json`), clean forward removal of `stale-spectrum/`, `LICENSE`, `docs/CHANGELOG.md`.
- **Restrictions:** Zero React runtime in base shell; minimal deps only (`astro`, `@astrojs/check`, `typescript`). No history rewrite.
- **Acceptance Criteria:** `npm run check` (`astro check` + `tsc --noEmit`) and `npm run build` succeed with 0 errors.

## Prompt 06 — Design Tokens & Base Styles *(Stage E)*
- **Inputs:** `docs/design/DESIGN_SYSTEM.md`, `PD-02`, `PD-03`.
- **Outputs:** `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css`.
- **Restrictions:** Monochrome first; zero drop shadows/neon gradients; respect `prefers-reduced-motion`; `max-width: 65ch` measure.
- **Acceptance Criteria:** Contrast ratios `≥ 4.5:1` verified; clean `:focus-visible` outlines; `astro build` green.

## Prompt 07 — Portfolio Content & Semantic Sections *(Stage F)*
- **Inputs:** `docs/developer-profile/*`, `PD-04`–`PD-08`.
- **Outputs:** Typed `src/data/profile.ts`, `projects.ts`, `capabilities.ts`; `BaseLayout.astro`, `Header.astro`, `Footer.astro`, all 7 sections (`Hero`, `About`, `FeaturedProjects`, `LabBuilds`, `Collaborations`, `Capabilities`, `Contact`), UI primitives (`ProjectCard`, `SectionHeading`, `Badge`).
- **Restrictions:** Zero `UNKNOWN` claims; zero fabricated metrics; forks explicitly credited to upstream; full readability with JS disabled.
- **Acceptance Criteria:** Schema unit tests pass; semantic landmarks & heading hierarchy valid; all URLs point to verified sources.

## Prompt 08 — GSAP Animation Integration *(Stage G)*
- **Inputs:** `docs/architecture/ANIMATION_ENGINE.md`, `docs/animation/MOTION_SPECIFICATIONS.md`, `MasterCar.astro`, `roadGeometry.ts`.
- **Outputs:** `src/motion/carStates.ts`, `src/motion/timeline.ts`, `src/motion/reducedMotion.ts` using `gsap`, `ScrollTrigger`, `MotionPathPlugin`.
- **Restrictions:** Native scroll only; zero idle `rAF` loops; exact license check in installed `gsap` package; clean `matchMedia()` teardown.
- **Acceptance Criteria:** All 10 states functional; smooth forward & reverse scroll; wheels rotate proportionally via arc length; calm static reduced-motion state.

## Prompt 09 — Responsive Implementation *(Stage H)*
- **Inputs:** `user/DESIGN_AND_MOTION_SPEC.md` §5, full assembled site.
- **Outputs:** Tuned breakpoint layouts & road amplitudes across Desktop (`1440×900`), Laptop (`1280×720`), Tablet (`768×1024`), Mobile Portrait (`390×844`), Mobile Landscape (`844×390`).
- **Restrictions:** Zero horizontal overflow; zero text overlapped by SVG car/road; mobile simplified vertical rail.
- **Acceptance Criteria:** Clean visual inspection across all 5 viewports with `scrollWidth <= clientWidth`.

## Prompt 10 — Accessibility Audit & Hardening *(Stage H)*
- **Inputs:** Assembled responsive site, WCAG 2.2 AA target.
- **Outputs:** `@axe-core/playwright` checks, keyboard navigation verification, skip link, contrast verification, reduced-motion checks.
- **Restrictions:** Never silence axe rules to fake a pass.
- **Acceptance Criteria:** `0` critical/serious accessibility violations; logical Tab order; full reduced-motion parity.

## Prompt 11 — Comprehensive Testing *(Stage H)*
- **Inputs:** Complete site + Playwright dev dep.
- **Outputs:** `docs/TESTING.md`, unit tests + Playwright E2E suite (bidirectional scroll, reduced-motion, responsive matrix, link validation, console error assertions).
- **Restrictions:** Distinguish `PASS`, `FAIL`, `BLOCKED`, `NOT TESTED` honestly.
- **Acceptance Criteria:** All automated unit/E2E/link tests pass with 0 console errors.

## Prompt 12 — Performance Optimization & Audit *(Stage I)*
- **Inputs:** Production build (`dist/`).
- **Outputs:** Measured Lighthouse report, JS/CSS/SVG transfer size breakdown, SVG optimization verification, recorded baselines in `docs/TESTING.md`.
- **Restrictions:** Measure rather than guess; keep raw reference media outside `dist/`.
- **Acceptance Criteria:** Performance budgets met (see [`EXECUTION_AND_ACCEPTANCE.md`](EXECUTION_AND_ACCEPTANCE.md) §4).

## Prompt 13 — CI/CD & Static Deployment *(Stage I)*
- **Inputs:** Passing Stage H & I checks, `PD-10` (GitHub Pages vs Vercel).
- **Outputs:** `.github/workflows/ci.yml` (and Pages deploy if selected), verified live deployment URL, updated `docs/CHANGELOG.md`, `docs/PHASE_TRACKER.md`, `user/PROJECT_STATE.md`.
- **Restrictions:** Direct commits to `main`; no PRs; verify live CI run and deployed HTTP 200 status.
- **Acceptance Criteria:** Green CI run verified on GitHub, live site tested across desktop/mobile, all docs synced.
