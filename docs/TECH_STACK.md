# Technology Stack Evaluation — portfolio-6606

## 1. Decision Summary

**Recommended Stack:** **Astro + TypeScript + Semantic HTML + Modular CSS + Inline SVG + GSAP (Core + ScrollTrigger + MotionPathPlugin)**

**React:** **Deferred / Not installed in the core shell.**  
Re-evaluate React only if a later approved phase introduces complex stateful interactive UI that clearly justifies an island runtime.

This is the simplest, lightest, and most maintainable architecture that satisfies every visual, animation, performance, and accessibility requirement in [`AGENTS.md`](../AGENTS.md).

## 2. Detailed Evaluation

### Astro

| Aspect | Assessment |
| --- | --- |
| Role | Static site framework, layout/component composition, asset optimization, scoped styling |
| Strengths | Zero JavaScript shipped by default; clean `.astro` components; native TypeScript support; effortless static deployment; island support if React is ever needed later |
| Trade-offs | Client-side animation code runs inside `<script>` modules rather than reactive component state — which is actually ideal for GSAP imperative timelines |
| Local Note | Node `v26.15.1` / npm `11.21.3` observed on machine; untracked local starter `stale-spectrum/` contains `astro: ^7.5.8` |
| Verdict | **ADOPT** — Best fit for fast initial render, minimal bundle, and content-first portfolio architecture |

### React

| Aspect | Assessment |
| --- | --- |
| Role | Optional UI component runtime for interactive islands |
| Strengths | Familiar ecosystem (owner already used React 18/19 in `OPP-Track`, `CAMPUS_WEBSITE`, `Roadmaps-generator`, `NexaSite`) |
| Trade-offs | Adds ~40–45 KB gzipped runtime + hydration overhead for mostly static portfolio content; virtual DOM reconciliation conflicts with imperative GSAP SVG timelines unless wrapped carefully with refs/cleanup |
| Verdict | **DEFER (Do Not Install Initially)** — Violates `AGENTS.md` §9 ("Avoid unnecessary dependencies. Avoid unnecessary client-side JavaScript") for a static single-page narrative portfolio. Add only as an isolated Astro island if a genuinely complex widget requires it |

### TypeScript

| Aspect | Assessment |
| --- | --- |
| Role | Strict typing for profile/project data, road geometry calculations, animation state machines, and Astro props |
| Strengths | Catches broken content schemas, missing evidence fields, and geometry math errors at build time; zero runtime overhead |
| Verdict | **ADOPT** — Use `strict` mode from Phase 01 onward |

### SVG (Native Inline Vector Graphics)

| Aspect | Assessment |
| --- | --- |
| Role | Master vintage racing car artwork, continuous transforming road, track markers, minimal icons |
| Strengths | Resolution-independent crisp monochrome lines at any DPR; tiny file size; directly scriptable via DOM/CSS/GSAP (`stroke-dasharray`, `stroke-dashoffset`, `getTotalLength()`, transform origins on wheel groups); zero raster bloat |
| Trade-offs | Complex paths need disciplined authoring and optimization (clean `viewBox`, minimal redundant nodes, unified stroke tokens) |
| Verdict | **ADOPT** — Core visual medium for both the master car and continuous road |

### GSAP (Core + ScrollTrigger + MotionPathPlugin)

| Aspect | Assessment |
| --- | --- |
| Role | Scroll-linked choreography, path-following car motion, state machine transitions, responsive media rules |
| Strengths | Industry-standard timeline control; native `MotionPathPlugin` aligns car position and tangent angle along any SVG `<path>`; `ScrollTrigger` handles smooth bidirectional `scrub` without hijacking native scroll; `gsap.matchMedia()` cleanly coordinates breakpoints and `prefers-reduced-motion` |
| Trade-offs | Adds client-side JS weight (confirm exact minified/gzipped bundle cost during Phase 01 install & build measurement); verify exact current license terms of GSAP and plugins in the installed package before publishing |
| Alternatives Considered | CSS Scroll-Driven Animations (great progressive enhancement, but browser support/complex MotionPath-with-state-machine control is still uneven compared to GSAP); Framer Motion (tied to React runtime — unnecessary overhead) |
| Verdict | **ADOPT** — Simplest proven tool capable of the full car state machine + bidirectional continuous road choreography |

## 3. Supporting Tooling (To Install Only When Approved)

| Category | Candidate | Why / When |
| --- | --- | --- |
| Styling | Modular vanilla CSS + Custom Properties | Zero build-time bloat, crisp token control for monochrome stroke/type system; Tailwind CSS not needed unless requested |
| Type Checking | `@astrojs/check` + `typescript` | Build-time template and strict TS verification |
| Linting & Formatting | ESLint + Prettier (or Biome) | Consistent code style & a11y lint rules |
| Unit Testing | Vitest (or Node native `node:test`) | Fast validation for data provenance schemas and road geometry math |
| E2E / Responsive / A11y | Playwright + `@axe-core/playwright` | Real-browser verification across 5 viewports, bidirectional scroll, and reduced-motion |
| Performance Audit | Lighthouse CLI | Measured Core Web Vitals and bundle verification |
| Hosting | GitHub Pages (default recommendation) or Vercel | Free, static-friendly, automated via GitHub Actions |

## 4. What We Intentionally Exclude

- No Three.js / WebGL / 3D engines (`AGENTS.md` §9).
- No React/Next.js/Svelte runtime in the base shell.
- No heavy CSS component libraries or generic portfolio templates.
- No runtime CMS, backend API, or database.
- No large bundled raw video files (`.mp4`/`.webm` reference media stays outside production bundles).
- No external analytics/tracking scripts unless explicitly requested.

## 5. Phase 00 Dependency Status

**Zero dependencies installed by this Phase 00 foundation.**  
Package installation will occur only after explicit user approval to enter Phase 01 (and after clarifying what to do with the pre-existing untracked `stale-spectrum/` Astro starter folder).
