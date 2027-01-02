# 10 — Stage Execution & Review Prompts (Stages K–S)

> Use one focused prompt per approved stage.

### Stage K — Car Asset Research & Preparation
> Source or author one legally clean, unbranded vintage endurance racing prototype `.glb` matching `src/assets/master-car.svg` proportions. Optimize with `gltfpack -cc -tc` to `≤ 1.2 MB`, place under `public/models/`, log full provenance/license in `user/ASSET_REGISTER.md`, and verify visually before Stage L.

### Stage L — Hero Display & 360° Interaction
> Build `src/components/visual/HeroShowcase.astro` inside a dedicated hero column (`≥ 1024px`) or stacked band (`< 1024px`) with instant `master-car.svg` poster LCP fallback, lazy-loaded tree-shaken Three.js renderer, monochrome studio lighting + soft ground shadow, mouse/touch (`pan-y`) + keyboard `ArrowLeft`/`ArrowRight` orbit, and `Reset` button. Capture & inspect screenshots at all 5 viewports.

### Stage M — Hero-to-Road Transition
> Extend `src/motion/timeline.ts` (single GSAP ScrollTrigger system — no second library) to smoothly align the hero showcase to side profile (`0% → 4%`) and hand off cleanly onto `#journey-car` at the road's starting bay (`4% → 8%`). Verify forward & reverse scroll via Playwright and screenshots.

### Stage N — Refined Car-on-Road Motion
> Adjust road anchor gutters and hero/finish parking bays so `#journey-car` never touches text labels (`DEF-02`), while staying locked onto `#road-centerline` with tangent rotation, independent wheel spin, and all 10 states across all 5 viewports.

### Stage O — Project Card Redesign
> Upgrade `src/components/ui/ProjectCard.astro` with `Problem / Solution` framing and create unique lightweight inline monochrome SVG technical schematics (`≤ 2 KB` each) for every flagship & lab project (`URGithub`, `ANIME-MIND`, `OPP-Track`, `AI Repo Analyzer`, `PathForge AI`, `Remote Mouse`, `Responsive 2D Character`, `CampX Replica`, `GATE DA 2027`, and `Regain` collab). Keep zero fabricated metrics.

### Stage P — Full-Page Visual Integration
> Harmonize spacing, typographic rhythm, sticky header opacity, and road-to-section clearance across the full page. Capture full-page + scrolled screenshots across all 5 viewports and fix any visual defects.

### Stage Q — Responsive & Performance Optimisation
> Measure exact raw/gzip/Brotli sizes for HTML, CSS, JS, Three.js lazy chunk, and `.glb`. Verify on-demand WebGL rendering (zero idle GPU loops), zero CLS on showcase box, and confirm constrained-device fallback works cleanly.

### Stage R — Accessibility & Regression Testing
> Run `npm run check`, `npm run typecheck`, `npm run test:unit`, and expanded Playwright suite covering `TC-01`–`TC-13` (incl. `@axe-core/playwright`, keyboard orbit, reduced motion, 5-viewport screenshots).

### Stage S — Production Verification
> Commit approved changes with conventional message, push to `main`, watch GitHub Actions workflow green, verify `https://learnerforge.github.io/portfolio-6606/` (`HTTP 200`, assets & `.glb` under `/portfolio-6606/`), and update `12-phase-tracker.md`.
