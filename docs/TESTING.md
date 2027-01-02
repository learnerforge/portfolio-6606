# Testing & Quality Assurance Log — `portfolio-6606`

> **Stage H Verified Run:** 2027-01-02 · Browser: Microsoft Edge (headless via `@playwright/test` `channel: 'msedge'`) against built `dist/` served by `npm run preview`.

---

> **Current regression status (2027-01-02):** The latest observed code-changing CI run for commit `856802e` passed Astro/TypeScript checks, standalone typecheck, unit tests and production build, but **failed Playwright E2E / axe-core**: 8 tests failed and 1 passed. Five viewport tests failed because `#master-car` was absent; car-scroll and reduced-motion checks also failed; axe-core reported serious contrast violations in the About principles section. The prior Stage H pass is historical and does not describe the current source state. Documentation-only runs 9 and 10 were cancelled by later pushes; run 11 was pending when this note was added. Re-check the latest run before release.

## 1. Automated Test Commands

```bash
npm run check      # astro check && tsc --noEmit
npm run typecheck  # tsc --noEmit
npm run test:unit  # node:test (roadGeometry + dataSchema + carStates)
npm run build      # static production build into dist/
npm run test:e2e   # Playwright 5-viewport, scroll, reduced-motion, axe-core & link checks
```

---

## 2. Stage H Verified Results Matrix

| Suite / Check | Status | Actual Result |
| --- | :---: | --- |
| `npm run check` (`astro check && tsc --noEmit`) | `PASS` | `Result (28 files): 0 errors, 0 warnings, 0 hints` (verified in Stage G) |
| `npm run test:unit` | `PASS` | `14 / 14` passed (`roadGeometry` C1 derivatives, `dataSchema` provenance, `carStates` 10 states) |
| `npm run build` | `PASS` | Static `dist/` built cleanly (`530 ms`) |
| E2E: Desktop `1440×900` (overflow, single-`M`, 9 car groups, 0 errors) | `PASS` | `1.0s` |
| E2E: Laptop `1280×720` | `PASS` | `904 ms` |
| E2E: Tablet `768×1024` | `PASS` | `962 ms` |
| E2E: Mobile Portrait `390×844` | `PASS` | `1.1s` |
| E2E: Mobile Landscape `844×390` | `PASS` | `1.1s` |
| E2E: Bidirectional scroll (`idle` → `final-lap` → `idle` + wheel rotation) | `PASS` | `2.5s` |
| E2E: `prefers-reduced-motion: reduce` | `PASS` | `1.2s` (stays `idle` across full scroll) |
| E2E: `@axe-core/playwright` (`0` critical / `0` serious violations) | `PASS` | `2.5s` |
| E2E: Internal anchor targets & safe external links (`noopener noreferrer`) | `PASS` | `858 ms` |
| Performance / Lighthouse & CI workflow | `COMPLETE` (see below) | Exact sizes measured; Lighthouse CLI **NOT TESTED** locally; CI run & live deploy verified after push |
| Live external HTTP URL reachability | `NOT TESTED` | Public GitHub URLs sourced from authenticated `gh api` |

---

- **Car-on-road fix re-verified (`tests/e2e/portfolio.spec.mjs`):** `9/9 PASS` (`20.0s`) across `1440×900`, `1280×720`, `768×1024`, `390×844`, and `360×800` — verifies 1 `#master-car`, 0 `#road-pacer`, actual car locked onto `#road-centerline` at top/mid/bottom scroll, reversible scroll & wheel spin, stationary car on road under `prefers-reduced-motion: reduce`, `0` critical/serious axe violations, and HTTP 200 favicon under `/portfolio-6606/`.

## 3. Stage I Production Bundle Measurements (`dist/`)

| File | Raw | Gzip | Brotli |
| --- | ---: | ---: | ---: |
| `index.html` | `39,534 B` | `8,220 B` | `6,653 B` |
| `_astro/index.*.js` (GSAP + ScrollTrigger + MotionPathPlugin) | `141,841 B` | `55,430 B` | `49,511 B` |
| `_astro/index.*.css` | `14,678 B` | `3,264 B` | `2,854 B` |
| `favicon.svg` | `483 B` | `256 B` | `231 B` |
| **Total** | **`196,536 B`** | **`67,170 B`** (`65.6 KB`) | **`59,249 B`** (`57.9 KB`) |

---

## 4. `npm audit` Security Triage

- Summary: `0 critical`, `2 high`, `3 moderate` (`5 total`).
- Complete chain: `astro` → `svgo` → `css-select` → (`css-what`, `domutils`).
- **Mitigation & Risk:** **Build-time only.** None of these packages ship in `dist/` or parse untrusted input at runtime — they run strictly at static build time over two trusted hand-authored SVGs. Do **not** run `npm audit fix --force` (which would downgrade `astro` from `7.5.8` to `5.15.9`). Re-audit when upstream Astro/SVGO publishes patched minor/patch releases.
