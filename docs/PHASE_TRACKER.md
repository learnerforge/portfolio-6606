# Phase Tracker — portfolio-6606

> **Governance:** Every phase requires explicit user approval before committing and before starting the next phase ([`AGENTS.md`](../AGENTS.md) §14).  
> **Current Branch:** `main` (`origin/main`)  
> **Observed HEAD:** `905f45e5b6eb8219e23d8f3fb1155674c6b8e2e2` (`docs(research): complete starter and visual research` — Phase 01A complete & synced on `origin/main`)

---

## 1. Master Phase Schedule

| Phase | Title | Dependencies | Key Deliverables | Acceptance Criteria | Approval Status | Commit / CI |
| --- | --- | --- | --- | --- | --- | --- |
| **00** | Project Initialization, Research & Blueprint | Repository verification | `AGENTS.md`, `README.md`, `.gitignore`, `docs/developer-profile/*`, `docs/TECH_STACK.md`, `docs/architecture/*`, `docs/design/*`, `docs/animation/*`, `docs/PHASE_TRACKER.md` | All factual claims have source URLs; no fabricated details; 11 technologies evaluated; complete visual/road/motion specs documented; zero website code built; all relative links & secret checks pass | **COMPLETE** | `cf17586` (on `origin/main`); CI: N/A |
| **01A** | Existing Starter Audit & Visual Foundation Research | Phase 00 | `docs/research/STARTER_AUDIT.md`, `docs/research/VISUAL_REFERENCE_RESEARCH.md`, `docs/design/MASTER_CAR_SPECIFICATION.md` | `stale-spectrum/` audited read-only; Options A/B/C compared; visual references linked; master car side-profile & SVG rig spec locked; zero assets generated or files moved | **COMPLETE** | `905f45e` (on `origin/main`) |
| **01B** | Toolchain Scaffold & Design Tokens | Approval + ground polarity & license choices | Root Astro 7 + strict TS config, forward removal of `stale-spectrum/`, `src/styles/tokens.css`, `base.css`, `layout.css`, `LICENSE`, `docs/CHANGELOG.md` | Clean root `astro check` + `tsc --noEmit` + `astro build`; zero unused deps; verified token contrast ratios | `NOT STARTED` | — |
| **02** | Master Vintage Racing Car Design & Reference Prep | Phase 01A complete | `docs/design/CAR_CONCEPT_DIRECTIONS.md`, `docs/design/MASTER_CAR_GENERATION_PROMPT.md`, `docs/design/CAR_REFERENCE_EVALUATION.md` *(Direction A, 917K-inspired, `400 × 140`, strict orthographic side profile facing right, collinear wheel centers `y = 94`)* | 3 concept directions evaluated; final Google Flow prompt & negative prompt locked; 9-group SVG decomposition specified; zero images/SVGs generated prior to reference supply | **DESIGN APPROVED — MASTER IMAGE GENERATION PENDING** | Uncommitted prep docs |
| **03** | Continuous Road System Geometry & Prototype | Phase 02 approval | `roadGeometry.ts` DOM-anchored path generator, `MasterRoad.astro`, unit tests for continuity invariants | Single continuous `<path>` (one `M` command); strictly monotonic Y anchors; finite bounds; adapts cleanly across desktop/tablet/mobile | `NOT STARTED` | — |
| **04** | Editorial Portfolio Sections & Verified Content Wiring | Phase 03 approval + owner confirmation on open profile items | Typed `src/data/*.ts`, `BaseLayout`, `Header`, `Footer`, all 7 semantic sections & UI primitives | Zero `UNKNOWN` claims; every project links to verified GitHub URL; forks honestly attributed; full keyboard readability without JS | `NOT STARTED` | — |
| **05** | GSAP ScrollTrigger & Car State Machine Integration | Phase 04 approval | `carStates.ts`, `timeline.ts`, `reducedMotion.ts`, bidirectional scrub + wheel arc-length coupling + 10 car states | All 10 states implemented per `MOTION_SPECIFICATIONS.md`; smooth forward & reverse scroll; zero scroll hijacking; calm static `prefers-reduced-motion`; zero idle loops | `NOT STARTED` | — |
| **06** | Responsive, Accessibility, Link & Visual QA | Phase 05 approval | `docs/TESTING.md`, Playwright E2E suite, `@axe-core/playwright`, link checker | PASS across 5 viewports (Desktop, Laptop, Tablet, Mobile Portrait, Mobile Landscape); zero horizontal overflow; zero text behind SVG; zero critical a11y violations; all links validated | `NOT STARTED` | — |
| **07** | Performance Audit, CI Workflow & Static Deployment | Phase 06 approval + hosting choice (GitHub Pages vs Vercel) | `.github/workflows/ci.yml`, Lighthouse audit results, final `CHANGELOG.md`, deployment verification | Production build green in CI; measured LCP/CLS/INP & JS transfer size recorded; live deployed URL verified; docs synced with implementation | `NOT STARTED` | — |

---

## 2. Phase 00 — Detailed Checklist

### Completed Work (Current Working Tree)
- [x] `AGENTS.md` read completely and verified intact.
- [x] Git remote, current branch, ownership, GitHub connectivity, `ADMIN` permission, and Git status verified (including detection of external commit `69c963f`).
- [x] Developer profile research created with source URLs:
  - [`docs/developer-profile/PROFILE.md`](developer-profile/PROFILE.md)
  - [`docs/developer-profile/PROJECT_INVENTORY.md`](developer-profile/PROJECT_INVENTORY.md)
  - [`docs/developer-profile/TECHNICAL_EVIDENCE.md`](developer-profile/TECHNICAL_EVIDENCE.md)
- [x] Technology evaluation updated for all 11 requested technologies:
  - [`docs/TECH_STACK.md`](TECH_STACK.md)
- [x] Architecture blueprints created:
  - [`docs/architecture/ARCHITECTURE.md`](architecture/ARCHITECTURE.md)
  - [`docs/architecture/ASSET_PIPELINE.md`](architecture/ASSET_PIPELINE.md)
  - [`docs/architecture/ANIMATION_ENGINE.md`](architecture/ANIMATION_ENGINE.md)
  - [`docs/architecture/ROAD_SYSTEM.md`](architecture/ROAD_SYSTEM.md)
- [x] Visual & motion blueprints created:
  - [`docs/design/VISUAL_IDENTITY.md`](design/VISUAL_IDENTITY.md)
  - [`docs/design/DESIGN_SYSTEM.md`](design/DESIGN_SYSTEM.md)
  - [`docs/animation/STORYBOARD.md`](animation/STORYBOARD.md)
  - [`docs/animation/MOTION_SPECIFICATIONS.md`](animation/MOTION_SPECIFICATIONS.md)
- [x] Index files synchronized (`README.md`, `docs/ARCHITECTURE.md`, `docs/USER_PROFILE.md`).
- [x] Zero website code, car illustrations, animation components, or commits created.

### Open Decisions Blocking Phase 01
1. **Commit approval:** Approve committing these Phase 00 documentation updates (`docs(foundation): complete Phase 00 specs and research`).
2. **`stale-spectrum/` disposition:** Already committed inside external commit `69c963f` — decide whether to adopt/promote it to repo root, leave archived, or remove in a clean forward commit (never rewrite history).
3. **Ground polarity:** Confirm Light Editorial (recommended default) vs Dark Matte Ground for `DESIGN_SYSTEM.md`.
4. **Optional accent:** Confirm pure monochrome vs one restrained signal accent (e.g., `#B8292F` for brake/ignition indicator).
5. **Profile confirmations:** Confirm whether to publish `bakkeraganesh@gmail.com`, exclude `bganesh_csm246606@mgit.ac.in`, confirm current "Open to" status, clarify fork contributor roles, and choose whether to link/supersede `https://learnerforge.github.io/learnerforge/`.
6. **License & hosting:** Choose repository license (e.g., MIT) and deployment host (GitHub Pages vs Vercel).

---

## 3. `AGENTS.md` §13 Documentation Mapping

| `AGENTS.md` Path | Current Location / Status |
| --- | --- |
| `docs/PROJECT_BRIEF.md` | [`docs/PROJECT_BRIEF.md`](PROJECT_BRIEF.md) |
| `docs/ARCHITECTURE.md` | Index pointer → [`docs/architecture/ARCHITECTURE.md`](architecture/ARCHITECTURE.md) |
| `docs/USER_PROFILE.md` | Index pointer → [`docs/developer-profile/PROFILE.md`](developer-profile/PROFILE.md) |
| `docs/DESIGN_SYSTEM.md` | Planned location consolidated at [`docs/design/DESIGN_SYSTEM.md`](design/DESIGN_SYSTEM.md) |
| `docs/ANIMATION_SYSTEM.md` | Consolidated at [`docs/architecture/ANIMATION_ENGINE.md`](architecture/ANIMATION_ENGINE.md) & [`docs/animation/MOTION_SPECIFICATIONS.md`](animation/MOTION_SPECIFICATIONS.md) |
| `docs/ASSET_PIPELINE.md` | Consolidated at [`docs/architecture/ASSET_PIPELINE.md`](architecture/ASSET_PIPELINE.md) |
| `docs/STORYBOARD.md` | Consolidated at [`docs/animation/STORYBOARD.md`](animation/STORYBOARD.md) |
| `docs/TESTING.md` | Planned for Phase 06 |
| `docs/CHANGELOG.md` | Planned for Phase 01+ |
| `docs/PHASE_TRACKER.md` | This file |
