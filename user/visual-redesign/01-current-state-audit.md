# 01 — Current State Audit (`850dc4c`)

> **Inspected Baseline:** `https://learnerforge.github.io/portfolio-6606/` · commit `850dc4c0e5af31ec72ec75db8c444dc32126c426`  
> **Overall Verdict:** **Technically solid foundation, visually unfinished experience.**

---

## 1. What Works Well (Preserve)

| Area | Current Implementation | Status |
| --- | --- | --- |
| Build & Framework | Astro `7.5.8` static output, strict TypeScript (`astro check`: `0/0/0`), `530–890 ms` builds | **KEEP** |
| CI/CD & Hosting | `.github/workflows/ci-deploy.yml` green (`verify-and-build` + `deploy`), live HTTP `200` under `/portfolio-6606/` | **KEEP** |
| Data & Provenance | Typed `src/data/{profile,projects,capabilities}.ts`, honest upstream fork attribution, unconfirmed/institutional emails excluded | **KEEP** |
| Road Math | `src/motion/roadGeometry.ts` — pure TS, single `M` command, exact `C1` continuity proven via derivative tests (`8/8` tests) | **KEEP (tune visual placement only)** |
| Master SVG Car | `src/assets/master-car.svg` — 9 modular `<g>` groups, `5,383 B` raw / `1,666 B` gzipped, crisp orthographic silhouette | **KEEP (road driving car + WebGL fallback)** |
| Testing Baseline | `14/14` unit tests, `9/9` Playwright E2E + axe-core (`0` critical/serious violations) | **KEEP & EXPAND** |
| Bundle Efficiency | `57.9 KB` Brotli total (`dist/` = `index.html`, CSS, GSAP bundle, favicon) | **BASELINE** |

---

## 2. Identified Visual & Experience Defects (To Fix in Stages K–P)

| ID | Severity | Observed Defect (from Browser Screenshots) | Root Cause |
| --- | :---: | --- | --- |
| `DEF-01` | **High** | **No dedicated hero car showcase** — hero renders empty space on the right (`00 / Scroll to follow the circuit`) while the tiny car sits rotated vertically (`~88°`) right over the `STARTING GRID · LEARNERFORGE` text label | `HeroSection.astro` removed the hero car without replacing it with a dedicated showcase stage; `journey-car` spawns at `anchor 0` (`x = 16%`) intersecting the eyebrow label |
| `DEF-02` | **High** | **Car-over-text / card edge collisions** — at `desktop_top` the car sits over `STARTING GRID`; at `desktop_bottom` it overlaps beside `Finish Line & Links` subtitle; on `mobile-390_mid` the rotated car brushes against `Lab Builds` heading | `.journey-car` sits at `z-index: 12` globally over an unreserved road corridor with no safe-zone padding around section headings or explicit hero/finish parking bays |
| `DEF-03` | **High** | **Car silhouette feels too small & vertically awkward** — pure 2D orthographic side elevation rotated `90°` nose-down looks slightly cramped against `1440px` editorial space and lacks a grand hero focal presence | Single flat side-profile SVG (`width: clamp(58px, 8.2vw, 118px)`) does double duty as both hero star and tiny road cruiser |
| `DEF-04` | **Medium** | **Generic project cards** — `ProjectCard.astro` uses identical bordered white boxes with text-only bullets across all 13 projects; lacks distinctive project-specific visual identity or engineering diagrams | No visual preview slot or bespoke SVG technical schematic system built yet |
| `DEF-05` | **Medium** | **No true 360° interactive hero showcase** — no drag/touch/keyboard inspection, no realistic perspective, studio lighting, or soft ground shadow | Stage C delivered strictly 2D flat orthographic line-art |
| `DEF-06` | **Low** | **Stale `user/` / `docs/` Stage F–I notes** — minor status references lag one commit behind `850dc4c` | Rapid stage progression; reconciled by `12-phase-tracker.md` |
| `DEF-07` | **Low** | **GitHub Actions Node 20 deprecation warnings** on `checkout@v4`, `setup-node@v4`, `upload-artifact@v4`, `deploy-pages@v4` | Upstream runner notice (non-blocking) |
| `DEF-08` | **Low** | **`npm audit`: 5 build-time transitive advisories** (`astro` → `svgo` → `css-select` → `css-what`/`domutils`) | Zero runtime exposure in `dist/`; waiting on upstream Astro/SVGO patch |

---

## 3. Summary

Do **not** throw away the Astro 7 foundation, typed data layer, CI/CD, Playwright suite, or `C1` road engine. All redesign effort should layer cleanly onto those proven pieces, resolving `DEF-01` through `DEF-05` systematically across Stages K–P.
