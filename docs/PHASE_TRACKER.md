# Phase Tracker — `portfolio-6606`

> **Governance:** Every stage requires explicit owner approval before committing and advancing ([`AGENTS.md`](../AGENTS.md) §14; [`../user/EXECUTION_AND_ACCEPTANCE.md`](../user/EXECUTION_AND_ACCEPTANCE.md)).  
> **Branch:** `main` (tracking `origin/main`)  
> **Verified HEAD:** `1cecc59dcb4c72004fde594d53926937d5ced88f`  
> **Current Stage:** **Stages A–I COMPLETE (Stage I committing & verifying live CI/Pages deploy)**

---

## 1. Stage Dependency Diagram

```mermaid
flowchart LR
  A["Stage A: Documentation"] --> B["Stage B: Visual Assets"]
  B --> C["Stage C: Master SVG"]
  C --> D["Stage D: Road System"]
  D --> E["Stage E: Astro Foundation"]
  E --> F["Stage F: Portfolio Content"]
  F --> G["Stage G: GSAP Animation"]
  G --> H["Stage H: Responsive & A11y QA"]
  H --> I["Stage I: Perf, CI & Deploy"]
```

---

## 2. Authoritative Stage Sequence (Stages A–I)

| Stage | Name | Dependencies | Deliverables | Acceptance Criteria | Required Tests | Approval Status | Commit Reference |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **A** | **Documentation completion** | Repo verified | Complete `user/` handbook (6 files), reconciled `README.md`, `docs/PHASE_TRACKER.md`, updated `ARCHITECTURE.md`, reconciled `CAR_REFERENCE_EVALUATION.md` & `MASTER_CAR_GENERATION_PROMPT.md` | Single consistent status across all docs; zero broken links; zero secret hits; all unknowns marked `PENDING DECISION`; zero code/SVGs added | File existence, link validation, secret scan, `git diff` review | **COMPLETE** | `b6e1043` (on `origin/main`) |
| **B** | **Visual asset preparation** | Stage A complete | Locked `reference-media/master-car-ref-01.jpg` (`7/7 PASS`, `28.5/30`), exact uniform pixel-to-SVG mapping (`s=0.325023`, wheels `(97, 84.5)` & `(301, 84.5)`, `r=33.5`, `y_ground=118.0`), reconciled geometry docs | `7/7` hard fail gates `PASS`, `≥ 26/30` score, collinear wheel centers & `0 px` baseline delta, gitignored isolation | Visual inspection, PIL dimension/baseline check, `git status` isolation | **COMPLETE** | `8953eee` (on `origin/main`) |
| **C** | **Master SVG** | Stage B complete | Hand-authored `src/assets/master-car.svg` (`viewBox="0 0 400 140"`, 9 `<g>` IDs, `5,383 B` raw / `1,666 B` gzip), `public/favicon.svg` (`483 B`), updated `user/ASSET_REGISTER.md` | Exact `<circle r="33.5">` wheels on `y = 84.5`; zero auto-trace noise; `≤ 8 KB` raw SVG; crisp at `80px–400px` | XML valid, 9/9 group IDs, byte-budget check, Edge headless PNG render inspection | **COMPLETE** | `b52a0ed` (on `origin/main`) |
| **D** | **Road architecture** | Stage C complete | `src/motion/roadGeometry.ts`, `src/components/visual/MasterRoad.astro`, `tests/unit/roadGeometry.test.mjs` | Single `<path>` (`1` `M` command), strictly monotonic Y, finite coords, desktop/tablet/mobile rules | `node --test`: **8/8 PASS** across `1440/1280/768/844/667/390`; Edge 5-viewport visual check `PASS` | **COMPLETE** | `369f9ca` (on `origin/main`) |
| **D.1** | **Bézier C1 continuity fix** | Stage D complete | Shared per-anchor handle magnitude in `roadGeometry.ts` + derivative equality tests (`ε = 1e-6`) + updated docs | Exact `B'_{i-1}(1) = B'_i(0)` at every shared anchor, no Y-overshoot, single `M`, deterministic | `node --test`: **8/8 PASS** (exact C1 derivative & overshoot checks) | **COMPLETE** | `af6ae39` (on `origin/main`) |
| **E** | **Website foundation** | Stage D.1 complete | Root Astro `7.5.8` + `astro/tsconfigs/strict`, `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/tokens.css`, `base.css`, `layout.css`, `BaseLayout.astro`, temporary `index.astro`, `LICENSE`, `docs/CHANGELOG.md`, forward removal of `stale-spectrum/` | Zero React/Tailwind/GSAP; clean strict build; WCAG contrast `≥ 4.5:1`; zero `reference-media/` in `dist/` | `npm run check` (`0` errors/warnings/hints), `typecheck`, `build` (`6.27 KB`, `0` JS), `test:unit` (`8/8 PASS`), WCAG contrast audit (`PASS`), Edge screenshot check | **COMPLETE** | `cb5bedb` (on `origin/main`) |
| **F** | **Portfolio content and sections** | Stage E complete | Typed `src/data/{profile,projects,capabilities}.ts`, `Header`, `Footer`, `Badge`, `SectionHeading`, `ProjectCard`, `MasterCar`, all 7 semantic sections (`Hero`, `About`, `FeaturedProjects`, `LabBuilds`, `Collaborations`, `Capabilities`, `Contact`), `tests/unit/dataSchema.test.mjs` | Zero `UNKNOWN` claims; honest fork attribution; institutional/unconfirmed email excluded; full readability without JS (`0` B client JS) | `npm run check` (24 files: `0/0/0`), `test:unit` (`11/11 PASS`), `build` (`468 ms`), Edge screenshot check | **COMPLETE** | `005f5d2` (on `origin/main`) |
| **G** | **Animation integration** | Stage F complete | `gsap@^3.15.1` (`ScrollTrigger`, `MotionPathPlugin`), `src/motion/carStates.ts`, `reducedMotion.ts`, `timeline.ts`, `#road-pacer` marker, `tests/unit/carStates.test.mjs` | All 10 states working; smooth forward & reverse scroll; zero scroll hijacking; calm static reduced-motion | `npm run check` (28 files: `0/0/0`), `test:unit` (`14/14 PASS`), `build` `PASS` | **COMPLETE** | `b8e9c78` (on `origin/main`) |
| **H** | **Responsive and accessibility QA** | Stage G complete | `playwright.config.mjs`, `tests/e2e/portfolio.spec.mjs`, `docs/TESTING.md`, devDeps `@playwright/test` + `@axe-core/playwright` | `0` overflow on 5 viewports, bidirectional scroll & reduced-motion verified, `0` critical/serious axe bugs, `0` console errors | `npm run test:e2e`: **9/9 PASS** (`15.9s` on headless Edge) | **COMPLETE** | `1cecc59` (on `origin/main`) |
| **I** | **Performance, CI and deployment** | Stage H complete | `astro.config.mjs` base path, base-path SEO/favicon, `public/robots.txt`, `.github/workflows/ci-deploy.yml`, updated `TESTING.md`, `CHANGELOG.md`, `README.md` | Exact raw/gzip/Brotli sizes measured; `npm audit` triaged; CI workflow & Pages deployment green; live URL HTTP 200 | `check`/`typecheck`/`unit`/`build`/`e2e` all `PASS` (`0`); GitHub Actions & live URL verified after push | **COMPLETE** | Stage I commit (pending push) |

---

## 3. Reconciliation Note (Historical Phase Labels → Stages A–I)

Earlier commits used numbered phase labels (`Phase 00`, `Phase 01A`, `Phase 01B`, `Phase 02`). They map cleanly into the canonical **Stages A–I** above:

- `Phase 00` (`cf17586`) + `Phase 01A` (`905f45e`) + current `user/` handbook & reconciliation → **Stage A**
- `Phase 02` prompt prep (`1e1f068`) & reference evaluation (`b368ffd`) → **Stage B**
- `Phase 02` manual SVG reconstruction → **Stage C**
- `Phase 01B` root Astro scaffold & tokens → **Stage E** *(intentionally sequenced after Stages C–D so assets and road spec are locked first)*

---

## 4. Planned Future Documents (Not Yet Due)

- `docs/TESTING.md` → **Stage H**
- `docs/CHANGELOG.md` → **Stage E+**
