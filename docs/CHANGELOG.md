# Changelog — `portfolio-6606`

All notable milestone commits are documented chronologically.

## Car-on-Road Integration Fix *(Current — committing)*
- Removed duplicate static `<MasterCar />` from `HeroSection.astro` and removed decorative `#road-pacer` dot from `MasterRoad.astro`.
- Mounted a single canonical `<div id="journey-car"><MasterCar /></div>` directly inside `.journey-wrapper` (`z-index: 12`, `pointer-events: none`).
- Updated `src/motion/timeline.ts` so the **actual car** travels along `#road-centerline` in its 1:1 SVG coordinate space using `getPointAtLength()` + tangent `rotation` + independent arc-length wheel rotation + all 10 states + forward/reverse native scroll.
- Fixed SVG geometry flush (`svg.getBoundingClientRect()`) + `requestAnimationFrame` sync so `prefers-reduced-motion: reduce` parks the stationary car accurately on the road start point.
- Expanded `tests/e2e/portfolio.spec.mjs` to assert exactly 1 `#master-car`, 0 `#road-pacer`, car-to-road proximity at top/mid/bottom scroll across `1440×900`, `1280×720`, `768×1024`, `390×844`, and `360×800`, reversible scroll, and reduced-motion stationary car placement (`9/9 PASS`).

## Stage I — `1ae4b61` (`ci(deploy): configure GitHub Pages CI/CD and base path`)
- Configured `site: 'https://learnerforge.github.io'` and `base: '/portfolio-6606'` in `astro.config.mjs`.
- Updated `src/layouts/BaseLayout.astro` with base-path-aware favicon, canonical URL, Open Graph, and Twitter Card meta tags.
- Added `public/robots.txt`.
- Updated `playwright.config.mjs` and `tests/e2e/portfolio.spec.mjs` to test under `/portfolio-6606/` (local Edge channel / Linux CI Chromium) with explicit favicon HTTP 200 assertion.
- Added `.github/workflows/ci-deploy.yml` running `npm ci`, `check`, `typecheck`, `test:unit`, `build`, Playwright Chromium E2E, and automated GitHub Pages deployment.
- Measured exact `dist/` payload: `196,536 B` raw / **`67,170 B` gzip** / **`59,249 B` Brotli** (zero unnecessary deps; no demonstrated bottleneck requiring code churn).
- Completed `npm audit` investigation: 5 build-time-only transitive advisories (`astro` → `svgo` → `css-select` → `css-what`, `domutils`); zero runtime exposure in static `dist/`; avoided breaking downgrade `astro@5.15.9`.

## Stage H — `1cecc59` (`test(qa): add Playwright responsive and accessibility suite`)
- Added `@playwright/test` and `@axe-core/playwright` devDependencies (running against installed Microsoft Edge channel).
- Added `playwright.config.mjs`, `tests/e2e/portfolio.spec.mjs`, and `docs/TESTING.md`.
- Verified **9/9 PASS** (`15.9s`): zero overflow on 5 viewports (`1440×900`, `1280×720`, `768×1024`, `390×844`, `844×390`), live single-`M` road, 9/9 car groups, zero console/page errors, bidirectional scroll & wheel rotation, `prefers-reduced-motion: reduce`, zero critical/serious axe violations, and safe anchor/external links.

## Stage G — `b8e9c78` (`feat(animation): integrate GSAP scroll and car state machine`)
- Installed `gsap@^3.15.1` (standard no-charge license; includes `ScrollTrigger` and `MotionPathPlugin`).
- Added `src/motion/carStates.ts` (all 10 car states + arc-length wheel angle formula), `src/motion/reducedMotion.ts`, and `src/motion/timeline.ts` (DOM-anchored C1 road sync, bidirectional scrub, one-shot ignition, `MotionPathPlugin` `#road-pacer` marker, `gsap.matchMedia()`).
- Wired `initPortfolioMotion()` into `src/pages/index.astro`.
- Added `tests/unit/carStates.test.mjs` (`14/14` total unit tests `PASS`).

## Stage F — `005f5d2` (`feat(site): implement portfolio content and semantic sections`)
- Added typed verified data modules (`src/data/profile.ts`, `src/data/projects.ts`, `src/data/capabilities.ts`) with strict exclusion of unconfirmed/institutional emails and zero fabricated metrics.
- Implemented UI primitives (`Badge`, `SectionHeading`, `ProjectCard`), layout (`Header`, `Footer`), `MasterCar.astro` wrapper (importing `src/assets/master-car.svg?raw` with zero duplication), and all 7 semantic portfolio sections with `data-road-anchor` attributes.
- Assembled full static portfolio in `src/pages/index.astro` (`dist/index.html` `39,330 B`, `CSS` `14,590 B`, `0 B` client JS).
- Added `tests/unit/dataSchema.test.mjs` (`11/11` total unit tests `PASS`).

## Stage E — `cb5bedb` (`feat(site): establish Astro foundation and design system`)
- Established root Astro `7.5.8` static application with strict TypeScript (`astro/tsconfigs/strict`).
- Added minimal dependencies only (`astro`, `@astrojs/check`, `typescript`).
- Implemented pure monochrome Light Editorial design tokens (`#F8F8F6` ground, `#FFFFFF` surface, `#111111` ink) in `src/styles/tokens.css`, `src/styles/base.css`, and `src/styles/layout.css`.
- Created `src/layouts/BaseLayout.astro` and minimal temporary foundation `src/pages/index.astro` (zero fabricated content, zero GSAP/React).
- Performed clean forward removal of legacy `stale-spectrum/` starter directory (`git rm -r stale-spectrum/`).
- Added standard MIT `LICENSE`.
- Preserved `src/assets/master-car.svg`, `public/favicon.svg`, `src/motion/roadGeometry.ts`, `src/components/visual/MasterRoad.astro`, and `tests/unit/roadGeometry.test.mjs`.

## Stage D.1 — `af6ae39` (`fix(road): guarantee C1 bezier continuity`)
- Updated `src/motion/roadGeometry.ts` to compute shared per-anchor vertical Bézier handles ensuring exact mathematical C1 continuity (`B'_{i-1}(1) = B'_i(0)`).
- Added derivative equality (`ε = 1e-6`) and zero-overshoot assertions to `tests/unit/roadGeometry.test.mjs`.

## Stage D — `369f9ca` (`feat(road): implement continuous responsive road geometry`)
- Implemented pure TypeScript `src/motion/roadGeometry.ts`, `src/components/visual/MasterRoad.astro`, and `tests/unit/roadGeometry.test.mjs`.

## Stage C — `b52a0ed` (`feat(assets): add modular master vintage racing car SVG`)
- Hand-authored 9-group `src/assets/master-car.svg` (`viewBox="0 0 400 140"`, `5,383 B` raw / `1,666 B` gzip) and `public/favicon.svg` (`483 B`).

## Stage B — `8953eee` (`docs(assets): finalize canonical car geometry and Stage B`)
- Reconciled exact uniform pixel-to-SVG geometry from `reference-media/master-car-ref-01.jpg` across all design specs.

## Stage A — `b6e1043` (`docs(handbook): complete Stage A documentation and user handbook`)
- Created the 6-file `user/` operational handbook, reconciled all docs, and established Stages A–I in `docs/PHASE_TRACKER.md`.

## Earlier Commits
- `b368ffd` — `docs(assets): evaluate canonical master car reference`
- `1e1f068` — Phase 02 concept directions & Google Flow prompt
- `905f45e` — `docs(research): complete starter and visual research`
- `cf17586` — Structured `docs/` specs, tech evaluation, profile research
- `69c963f` — Initial docs + legacy `stale-spectrum/` starter
- `4c4818c` — Initial commit
