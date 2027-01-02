# 08 — Implementation Roadmap (Stages J–S)

```mermaid
flowchart LR
  J["J: Audit & Research"] --> K["K: 3D Car Asset Prep"]
  K --> L["L: 360° Hero Showcase"]
  L --> M["M: Hero-to-Road Transition"]
  M --> N["N: Refined Car-on-Road"]
  N --> O["O: Case-Study Cards"]
  O --> P["P: Full-Page Integration"]
  P --> Q["Q: Responsive & Perf Opt"]
  Q --> R["R: A11y & Regression QA"]
  R --> S["S: Production Verification"]
```

| Stage | Name | Prerequisites | Core Deliverables | Exit Gate |
| --- | --- | --- | --- | --- |
| **J** | Audit & research | Stage I + `850dc4c` live | `user/visual-redesign/*` (13 docs) | All 13 docs complete, links valid, zero code changed |
| **K** | Car asset research & preparation | Stage J approval | Licensed/original `.glb` (`≤ 1.2 MB` Meshopt) **or** approved turntable stopgap + `ASSET_REGISTER.md` entry | Provenance verified, zero trademark infringement, proportions match `master-car.svg` |
| **L** | Hero display & 360° interaction | Stage K | Dedicated `HeroShowcase.astro`, lazy-loaded tree-shaken Three.js viewer, SVG poster LCP fallback, mouse/touch/keyboard orbit + Reset | Zero overlap with heading/CTAs; crisp studio lighting & shadow; smooth 5-viewport screenshots |
| **M** | Hero-to-road transition | Stage L | Seamless `0% → 8%` ScrollTrigger handoff (orbit to side profile → crossfade/scale bridge to road start anchor) | No disappear/reappear pop; symmetric reverse scroll |
| **N** | Actual car-on-road motion | Stage M | Refined road gutters & safe zones eliminating `DEF-02`; `#journey-car` tangent-locked with wheel spin + 10 states | Zero car-over-text collisions at `top`/`mid`/`bottom` on all 5 viewports |
| **O** | Project card redesign | Stage J (can prep specs in parallel) | Upgraded `ProjectCard.astro` (`Problem`/`Solution`, bespoke `16:7` inline monochrome SVG schematics per project, hover/focus polish) | Every flagship & lab card has unique vector diagram; zero fabricated metrics |
| **P** | Full-page visual integration | Stages N + O | Harmonized rhythm across Hero → Contact, consistent margins, finish bay parking above contact links | Full-page screenshots inspected & approved across all 5 viewports |
| **Q** | Responsive & performance opt | Stage P | Measured raw/gzip/Brotli bundle report, lazy-load verification, on-demand WebGL render check | LCP/CLS/bundle budgets within [`07-performance-accessibility.md`](07-performance-accessibility.md) |
| **R** | Accessibility & regression QA | Stage Q | Expanded Playwright suite (`1440×900`, `1280×720`, `768×1024`, `390×844`, `360×800`), `@axe-core/playwright`, keyboard + reduced-motion tests | `100%` passing local + CI |
| **S** | Production verification | Stage R | Commit, push to `main`, green GitHub Actions run, live URL probe & screenshot verification of `https://learnerforge.github.io/portfolio-6606/` | Live site matches local verified build |
