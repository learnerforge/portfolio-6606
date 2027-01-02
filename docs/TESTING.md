# Testing & Quality Assurance Log — `portfolio-6606`

> **Stage H Verified Run:** 2027-01-02 · Browser: Microsoft Edge (headless via `@playwright/test` `channel: 'msedge'`) against built `dist/` served by `npm run preview`.

---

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
| Performance / Lighthouse & CI workflow | `NOT TESTED` | Queued for **Stage I** |
| Live external HTTP URL reachability | `NOT TESTED` | Public GitHub URLs sourced from authenticated `gh api` |
