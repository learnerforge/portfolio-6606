# Project State — `portfolio-6606`

> **Snapshot Verified:** 2027-01-02  
> **Repository:** <https://github.com/learnerforge/portfolio-6606> (`PUBLIC`)  
> **Branch:** `main` (tracking `origin/main`, synchronized `0` ahead / `0` behind)  
> **Verified HEAD Commit:** `1cecc59dcb4c72004fde594d53926937d5ced88f`  
> **Authoritative Stage:** **Stages A–I COMPLETE (Verifying live GitHub Actions CI & Pages deployment)**

---

## 1. Current Stage Summary

| Status Flag | Meaning |
| --- | --- |
| Stage A — Documentation & `user/` handbook | **COMPLETE** (`b6e1043`) |
| Stage B — Visual asset preparation (`master-car-ref-01.jpg`) | **COMPLETE** (`8953eee`) — exact uniform mapping onto `400 × 140`, wheels normalized to `(97, 84.5)` & `(301, 84.5)`, `r = 33.5`, `y_ground = 118.0` |
| Stage C — Master SVG (`src/assets/master-car.svg`, `public/favicon.svg`) | **COMPLETE** (`b52a0ed`) — XML valid, 9/9 groups, `5,383 B` raw / `1,666 B` gzipped |
| Stage D — Road architecture (`roadGeometry.ts`, `MasterRoad.astro`) | **COMPLETE** (`369f9ca`) — single `M` path, 8/8 unit tests `PASS`, 5-viewport Edge render verified |
| Stage D.1 — Bézier C1 continuity correction | **COMPLETE** (`af6ae39`) — shared per-anchor handle magnitude `min(prevSpan, nextSpan) * curveTension`, exact derivative equality tests `PASS` |
| Stage E — Website foundation (root Astro `7.5.8` + monochrome tokens) | **COMPLETE** (`cb5bedb`) — `stale-spectrum/` removed cleanly, `astro check` (`0/0/0`), `build` (`6.27 KB`, `0` JS), contrast `PASS` |
| Stage F — Portfolio content & semantic sections | **COMPLETE** (`005f5d2`) — typed verified data layer, 7 sections, `MasterCar` + `MasterRoad` integrated, `11/11` unit tests `PASS` |
| Stage G — GSAP animation integration | **COMPLETE** (`b8e9c78`) — `gsap@^3.15.1`, 10 states, arc-length wheels, DOM-synced road, `14/14` unit tests `PASS` |
| Stage H — Responsive & accessibility QA | **COMPLETE** (`1cecc59`) — Playwright + axe-core (`9/9 PASS`), `docs/TESTING.md` |
| Stage I — Performance, CI & deployment | **COMPLETE** (`1ae4b61`) — live at `https://learnerforge.github.io/portfolio-6606/` (`HTTP 200`), workflow `53246294655` green |
| Car-on-road integration fix | **COMPLETE** — single `#master-car` drives directly on `#road-centerline`, `#road-pacer` removed, `9/9` E2E tests `PASS` across `1440/1280/768/390/360` |

---

## 2. Verified Commit History (`origin/main`)

| Short SHA | Full SHA / Note | Commit Message | Content |
| --- | --- | --- | --- |
| `1cecc59` | `1cecc59dcb4c72004fde594d53926937d5ced88f` (HEAD prior to Stage I) | `test(qa): add Playwright responsive and accessibility suite` | Playwright config, 9 E2E/a11y tests, `docs/TESTING.md` |
| `b8e9c78` | `b8e9c784bb63114328481e7f01c809d3f0e2e332` (HEAD prior to Stage H) | `feat(animation): integrate GSAP scroll and car state machine` | `gsap@^3.15.1`, `carStates.ts`, `reducedMotion.ts`, `timeline.ts` |
| `005f5d2` | `005f5d20f87a00dcad387df74b729c82741e98f5` (HEAD prior to Stage G) | `feat(site): implement portfolio content and semantic sections` | Verified data modules, 7 sections, `MasterCar` + `MasterRoad` |
| `cb5bedb` | `cb5bedbc8ed69e10ffca1f3a6b885b199e6373fe` (HEAD prior to Stage F) | `feat(site): establish Astro foundation and design system` | Root Astro 7, monochrome CSS, MIT `LICENSE`, `stale-spectrum/` removed |
| `af6ae39` | `af6ae393fad56b06eb3c6dd90323fda00ff36dd9` (HEAD prior to Stage E) | `fix(road): guarantee C1 bezier continuity` | Shared handles + exact C1 derivative equality tests |
| `369f9ca` | `369f9ca998ba2d4aabceb8ba355d3b4f92501747` (HEAD prior to D.1) | `feat(road): implement continuous responsive road geometry` | `roadGeometry.ts`, `MasterRoad.astro`, unit tests, docs |
| `b52a0ed` | `b52a0ed2d56692957b9507a7685c385901bd0e2e` | `feat(assets): add modular master vintage racing car SVG` | `master-car.svg` (9 groups), `favicon.svg`, updated register & tracker |
| `8953eee` | `8953eee96910a872bb6b4eee0ba6538d241f9081` | `docs(assets): finalize canonical car geometry and Stage B` | Exact measured car geometry reconciled across all specs |
| `b6e1043` | `b6e10437113aa7f6f080697235468dbdc54590d6` | `docs(handbook): complete Stage A documentation and user handbook` | Complete `user/` handbook (6 files) + reconciled docs & Stages A–I tracker |
| `b368ffd` | `b368ffddedf9601c22c4656a07a43dc8332bee76` | `docs(assets): evaluate canonical master car reference` | Evaluation rubric populated for `master-car-ref-01.jpg` + `PHASE_TRACKER.md` |
| `1e1f068` | `1e1f068599629203dea07f9b39e0e9103be305a9` | `committed at 2027-01-02 08:31:36` *(auto-commit)* | Phase 02 concept directions, Google Flow prompt, updated spec |
| `905f45e` | `905f45e5b6eb8219e23d8f3fb1155674c6b8e2e2` | `docs(research): complete starter and visual research` | `STARTER_AUDIT.md`, `VISUAL_REFERENCE_RESEARCH.md`, `MASTER_CAR_SPECIFICATION.md` |
| `cf17586` | `cf175867866bff1371c51d461230f71fea228493` | `committed at 2027-01-01 23:11:08` *(auto-commit)* | Structured `docs/` specs, 11-tech evaluation, profile research |
| `69c963f` | `69c963f623fad463733bfb8a7d0cdf268cccd953` | `committed at 2027-01-01 22:56:20` *(auto-commit)* | Initial docs + pre-existing `stale-spectrum/` Astro starter |
| `4c4818c` | `4c4818cdfd665eaf3e332ff193edef5f0e70f4f8` | `Initial commit` | Initial 16-byte `README.md` |

*(Note: Never rewrite history or force-push to alter auto-commit messages `69c963f`, `cf17586`, or `1e1f068`.)*

---

## 3. Existing Repository Structure

```text
portfolio-6606/
├── AGENTS.md                        # Master project constitution (tracked)
├── README.md                        # Repository overview & doc map (tracked)
├── .gitignore                       # Ignores node_modules, dist, .env, reference-media/, videos (tracked)
├── user/                            # Operational handbook (NEW — uncommitted Stage A)
│   ├── README.md
│   ├── PROJECT_STATE.md
│   ├── ASSET_REGISTER.md
│   ├── DESIGN_AND_MOTION_SPEC.md
│   ├── ROADMAP_AND_PROMPTS.md
│   └── EXECUTION_AND_ACCEPTANCE.md
├── docs/                            # Detailed specifications & research (tracked)
│   ├── PHASE_TRACKER.md             # Authoritative Stages A–I tracker
│   ├── PROJECT_BRIEF.md
│   ├── TECH_STACK.md
│   ├── ARCHITECTURE.md              # Index pointer → docs/architecture/*
│   ├── USER_PROFILE.md              # Index pointer → docs/developer-profile/*
│   ├── developer-profile/           # PROFILE.md, PROJECT_INVENTORY.md, TECHNICAL_EVIDENCE.md
│   ├── research/                    # STARTER_AUDIT.md, VISUAL_REFERENCE_RESEARCH.md
│   ├── architecture/                # ARCHITECTURE.md, ASSET_PIPELINE.md, ANIMATION_ENGINE.md, ROAD_SYSTEM.md
│   ├── design/                      # VISUAL_IDENTITY.md, DESIGN_SYSTEM.md, MASTER_CAR_SPECIFICATION.md,
│   │                                # CAR_CONCEPT_DIRECTIONS.md, MASTER_CAR_GENERATION_PROMPT.md,
│   │                                # CAR_REFERENCE_EVALUATION.md
│   └── animation/                   # STORYBOARD.md, MOTION_SPECIFICATIONS.md
├── reference-media/                 # GITIGNORED local-only raw reference storage
│   ├── master-car-ref-01.jpg        # 1344×756 JPEG (249,998 B) — reference only, never bundled
│   └── provenance.md                # Local provenance notes
└── stale-spectrum/                  # Tracked Astro ^7.5.8 starter (from 69c963f; untouched, scheduled for forward removal in Stage E)
```

---

## 4. Work Completed vs Not Yet Started

### Completed (Documentation & Research)
- Repository verification, remote/ownership checks (`learnerforge`, `ADMIN`).
- Public GitHub research across all 19 public repos (13 non-fork incl. `portfolio-6606`, 6 forks) with source URLs.
- 11-technology evaluation (`Astro`, `React`, `TypeScript`, `SVG`, `GSAP`, `ScrollTrigger`, `MotionPathPlugin`, `FFmpeg`, `OpenCV`, `Inkscape`, `Playwright`).
- Read-only audit of `stale-spectrum/` recommending Option B (fresh root Astro 7 app; forward removal of `stale-spectrum/`).
- Historical endurance car research, Direction A approval, strict orthographic prompt & negative prompt, and Candidate 01 evaluation (`master-car-ref-01.jpg`, `7/7` hard gates `PASS`, `28.5/30`).
- Reconciled `user/` handbook + unified **Stages A–I** tracker.

### Not Yet Started (Blocked Pending Stage Approvals)
- Canonical SVG reconstruction (`MasterCar.astro`).
- Continuous road implementation (`roadGeometry.ts`, `MasterRoad.astro`).
- Root Astro 7 + strict TypeScript scaffold & forward removal of `stale-spectrum/`.
- CSS design token implementation (`tokens.css`, `base.css`, `layout.css`).
- Portfolio section markup & typed `src/data/*.ts` content modules.
- GSAP `ScrollTrigger` + `MotionPathPlugin` + 10-state car machine integration.
- Playwright E2E, `@axe-core/playwright`, link validation, Lighthouse audit, CI workflow, and deployment.

---

## 5. Pending Decisions (`PENDING DECISION`)

| ID | Decision Required | Current Default / Recommendation | Needed By |
| --- | --- | --- | --- |
| `PD-01` | Confirm `master-car-ref-01.jpg` as final reference vs generate additional candidates in Google Flow | Accept `master-car-ref-01.jpg` (normalize `r=22` equal wheels on `y=94` in SVG) | Stage B → Stage C |
| `PD-02` | Ground color polarity (Light Editorial `#F8F8F6` vs Dark Matte `#0D0D0D`) | Light Editorial (Option A) | Stage E |
| `PD-03` | Optional single functional accent (`#B8292F` brake/ignition cue) vs pure monochrome | Pure monochrome default | Stage E |
| `PD-04` | Public email display (`bakkeraganesh@gmail.com`) & confirm exclusion of `bganesh_csm246606@mgit.ac.in` | Exclude institutional email; confirm Gmail | Stage F |
| `PD-05` | Current "Open to" status (internships, research, hackathons, open source) | Confirm active list before publishing | Stage F |
| `PD-06` | Exact contributor roles on forked repos (`SkillGapAI_Project`, `resume-screening-ml`, `smart-mobility-insights`, `research-regain-windows`) | Show verified commit counts + upstream credit until roles confirmed | Stage F |
| `PD-07` | Whether to link to or supersede `https://learnerforge.github.io/learnerforge/` | Link as existing showcase until launch | Stage F |
| `PD-08` | Whether to quote numeric README benchmarks (`Anime-AI`, `OPP-Track`, `AI-GitHub-Repository-Analyzer`, `Responsive-2D-character`) | Keep qualitative until independently re-measured | Stage F |
| `PD-09` | Repository license (`MIT` vs other) | `MIT` (matches most owned repos) | Stage E |
| `PD-10` | Primary deployment host (GitHub Pages vs Vercel) | GitHub Pages via GitHub Actions | Stage I |
| `PD-11` | Forward removal of `stale-spectrum/` at Stage E | Approve clean `git rm -r stale-spectrum/` in Stage E commit | Stage E |
| `PD-12` | Pause automatic timestamp commits (`committed at ...`) on this repo | Exclude `portfolio-6606` from auto-commit tool during active phases | Immediate |

---

## 6. Explicit Restrictions (Active Now)

- **No** website code, Astro components, or production SVG files yet.
- **No** new image or video generation.
- **No** npm dependency installation at repository root.
- **No** deletion/modification of `stale-spectrum/`.
- **No** Git history rewrite, force-push, or pull requests.
- **No** commit or push until owner explicitly approves the completed Stage A report.
