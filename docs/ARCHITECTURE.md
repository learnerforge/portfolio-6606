# Architecture — portfolio-6606

## 1. Architectural Philosophy

**Static-first, vector-native, progressive motion.**  
The site ships semantic HTML and CSS with zero framework hydration overhead for content sections, layered with a single lightweight TypeScript motion controller (GSAP + ScrollTrigger + MotionPathPlugin) operating on reusable inline SVG geometry.

```text
+-------------------------------------------------------------------+
|  Content Layer (Astro static HTML + typed TypeScript data)        |
|  - Verified profile data, projects, principles, links, metadata   |
|  - Always readable without JavaScript or with reduced motion      |
+-------------------------------------------------------------------+
|  Road & Car Layer (One Master Inline SVG System)                  |
|  - Canonical vintage racing car <g> rig (chassis, wheels, detail) |
|  - Continuous transforming SVG road path spanning sections        |
|  - Pointer-events: none; aria-hidden="true"                       |
+-------------------------------------------------------------------+
|  Motion Layer (Client-side TS module via GSAP)                    |
|  - Single ScrollTrigger-coordinated master timeline               |
|  - MotionPath positioning + car state machine                     |
|  - gsap.matchMedia() for desktop / tablet / mobile / reduced      |
+-------------------------------------------------------------------+
```

## 2. Component Architecture

Proposed directory layout (to be scaffolded only in Phase 01 after approval):

```text
portfolio-6606/
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── public/
│   ├── favicon.svg              # Minimal monochrome mark derived from car/track
│   └── robots.txt
├── src/
│   ├── styles/
│   │   ├── tokens.css           # Monochrome palette, typography, spacing, stroke widths
│   │   ├── base.css             # Reset, semantic defaults, focus rings, reduced-motion
│   │   └── layout.css           # Responsive grid, road-layer z-index rules, containers
│   ├── data/
│   │   ├── profile.ts           # Typed verified identity, bio, principles, links
│   │   ├── projects.ts          # Typed original & collaborative project entries
│   │   └── capabilities.ts      # Evidence-backed technical stack groups
│   ├── components/
│   │   ├── layout/
│   │   │   ├── BaseLayout.astro # HTML shell, SEO meta, Open Graph, skip link
│   │   │   ├── Header.astro     # Minimal accessible nav + progress indicator
│   │   │   └── Footer.astro     # Finish-line colophon + repo/source attribution
│   │   ├── visual/
│   │   │   ├── MasterCar.astro  # Canonical vintage racing car SVG component
│   │   │   └── MasterRoad.astro # Continuous transforming SVG road component
│   │   ├── sections/
│   │   │   ├── HeroSection.astro
│   │   │   ├── AboutSection.astro
│   │   │   ├── FeaturedProjectsSection.astro
│   │   │   ├── LabBuildsSection.astro
│   │   │   ├── CollaborationsSection.astro
│   │   │   ├── CapabilitiesSection.astro
│   │   │   └── ContactSection.astro
│   │   └── ui/
│   │       ├── ProjectCard.astro
│   │       ├── Badge.astro
│   │       └── SectionHeading.astro
│   ├── motion/
│   │   ├── carStates.ts         # Car state definitions & micro-transform parameters
│   │   ├── roadGeometry.ts      # Breakpoint-aware road path descriptors & anchors
│   │   ├── timeline.ts          # GSAP ScrollTrigger + MotionPath orchestration
│   │   └── reducedMotion.ts     # Static resting layout fallback & cleanup
│   └── pages/
│       └── index.astro          # Single-page continuous journey assembly
├── tests/
│   ├── unit/                    # Data schema, link integrity, road geometry helpers
│   └── e2e/                     # Playwright responsive, scroll, reduced-motion, a11y
└── docs/                        # Project documentation (AGENTS.md §13)
```

### Design Invariants
- Zero component overlap between `src/components/visual/` (decorative, `aria-hidden="true"`, `pointer-events: none`) and interactive content layers.
- Content sections render completely legible before any JS runs.
- Each section exposes a stable `data-road-anchor="<section-id>"` attribute so road waypoints calculate against real DOM layout rather than fragile hardcoded pixel offsets.

## 3. Asset Architecture

- **Production Vector Assets:** Stored in `src/components/visual/` (inlined for GSAP/CSS stroke manipulation) or `src/assets/` (Astro-processed SVG). Optimized cleanly with consistent `viewBox`, uniform `stroke-width`, `stroke-linecap`, and `stroke-linejoin`.
- **Canonical Car Rig:** One master `<g id="master-car">` containing modular sub-groups:
  - `#car-chassis` (outer continuous silhouette)
  - `#car-wheel-front` / `#car-wheel-rear` (independent rotation pivots)
  - `#car-cockpit` (minimal windshield / headrest / driverless outline)
  - `#car-exhaust` (subtle ignition / acceleration stroke cues)
  - `#car-brake` (optional restrained accent/stroke indicator)
- **Reference Media Separation:** Any generated reference videos, style frames, or sketches live **outside** `src/` and `public/` (e.g., gitignored `reference-media/` or external storage) per `AGENTS.md` Section 8. Never bundled into production.
- **Fonts:** System neo-grotesk / mono fallback or a single self-hosted WOFF2 subset (zero layout shift with `font-display: swap` and matched metrics). Decision finalized in `DESIGN_SYSTEM.md`.

## 4. Motion Architecture

- **Engine:** GSAP core + `ScrollTrigger` + `MotionPathPlugin` initialized once in `src/motion/timeline.ts` on `DOMContentLoaded` (respecting Astro's client bundling).
- **Native Scroll Only:** Never hijack wheel/touch scrolling or replace browser scrollbars. Use `scrub` tied directly to native document scroll progress.
- **Bidirectional Safety:** Every tween uses reversible timeline segments (`fromTo` or scrubbed progress) so scrolling upward smoothly reverses car orientation, wheel spin, road draw, and state transitions.
- **Car State Machine:** Finite states aligned with `AGENTS.md` §7:
  `idle`, `ignition`, `acceleration`, `braking`, `turning`, `cornering`, `drifting`, `gear-shifting`, `pit-stop`, `final-lap`.
  Each state maps to deterministic SVG transforms (pitch tilt, wheel spin rate, exhaust stroke pulse, micro-suspension bounce, subtle slip angle) — documented fully in `ANIMATION_SYSTEM.md` before implementation.
- **Responsive + Reduced Motion:**
  - Managed through `gsap.matchMedia()`.
  - `(prefers-reduced-motion: reduce)`: kill active scroll scrubs, show complete continuous road stroke, park car cleanly at hero/section anchors without continuous motion or wheel spin.
  - Narrow viewports (`< 768px`): simplify drift/cornering angles to smooth vertical path travel along the margin spine so text columns stay unobstructed.
- **Performance Guardrails:**
  - Animate GPU-composited transforms (`transform`, `opacity`) and bounded `stroke-dashoffset` only.
  - Avoid layout-thrashing reads inside scroll callbacks; recompute anchor geometry only on debounced `ResizeObserver` / `ScrollTrigger.refresh()`.
  - No `requestAnimationFrame` loops running when idle.

## 5. Road Architecture

The continuous road is the single visual backbone connecting every section from top to bottom.

- **Single Coordinate Strategy:**
  - Desktop/Laptop (`≥ 1024px`): Full-width SVG overlay (`position: absolute; inset: 0; width: 100%; height: 100%`) dynamically synced to the page wrapper's measured height and section `[data-road-anchor]` bounding boxes.
  - Tablet (`768px–1023px`): Narrower curve amplitude keeping text margins generous.
  - Mobile (`< 768px`): Continuous left-rail or subtle center-margin vertical track with gentle bends at section headers; zero horizontal overflow.
- **Visual Grammar:**
  - Outer road boundary edges (parallel thin monochrome strokes, or a single strong continuous spine + muted dashed centerline depending on `DESIGN_SYSTEM.md` choice).
  - Seamless transition segments that flare open around Featured Projects ("sector bays") and collapse back into a single line between sections.
  - Consistent SVG `preserveAspectRatio` and non-scaling/calibrated stroke weight so lines remain crisp at all DPRs.
- **Single Source of Truth:** Path construction logic lives exclusively in `src/motion/roadGeometry.ts`. Components declare anchors; the road generator connects them deterministically.

## 6. Content Architecture

- **Typed Data Modules (`src/data/`):** All personal details, project cards, verified links, fork attributions, and skill categories live in strongly typed TypeScript files rather than scattered inside markup.
- **Provenance Metadata:** Every project record carries:
  - `id`, `title`, `repoUrl`, `liveUrl?`
  - `ownership`: `'original' | 'fork-contributor' | 'fork-reference'`
  - `verificationStatus`: `'VERIFIED' | 'USER_CONFIRMATION_REQUIRED'`
  - `evidence`: array of repository paths / README / API metadata references
  - `summary`, `stack`, `highlights`, `license`, `lastPushedAt`
- **Build-Time Enforcement:** TypeScript unions prevent unverified (`UNKNOWN`) entries from entering production build arrays.
- **Zero Backend:** All content is compiled statically at build time. Contact links use standard mailto/profile URLs (no server-side form endpoint unless genuinely required later).

## 7. Testing Architecture

Planned layers (documented in detail in `docs/TESTING.md` during implementation phases):

1. **Static Checks:** `astro check` + `tsc --noEmit` + ESLint / Biome lint rules + formatting check.
2. **Unit Tests (Vitest or Node test runner):**
   - Data schema invariants (no empty URLs, valid ownership classifications, no `UNKNOWN` items published).
   - Road geometry math (finite path output, monotonic Y anchors, no NaN coordinates).
   - Car state machine transition guards.
3. **Build Validation:** `astro build` succeeds cleanly with zero errors and inspected bundle size budget.
4. **Browser / E2E Tests (Playwright):**
   - Bidirectional scroll verification (car moves forward down-page and reverses cleanly up-page).
   - Reduced-motion verification (`prefers-reduced-motion: reduce`).
   - Responsive matrix: Desktop (1440×900), Laptop (1280×720), Tablet (768×1024), Mobile Portrait (390×844), Mobile Landscape (844×390).
   - Zero horizontal overflow (`scrollWidth <= clientWidth`), zero console errors, no text hidden behind SVG layers.
   - Internal anchor navigation and external link validation.
5. **Accessibility & Performance:**
   - Semantic landmark checks, keyboard focus order, contrast ratios, axe-core automated audit.
   - Lighthouse / Core Web Vitals measurement (LCP, CLS, INP, JS transfer size).

Every test report will strictly distinguish `PASS`, `FAIL`, `BLOCKED`, and `NOT TESTED`.

## 8. Deployment Architecture

- **Output Mode:** Pure static site (`output: 'static'`) generating flat HTML, CSS, minimal JS, and SVG into `dist/`.
- **Compatible Hosts (Zero Lock-in):**
  - GitHub Pages (via GitHub Actions workflow on `main` push — fits existing `learnerforge.github.io` ecosystem).
  - Vercel or Cloudflare Pages (if custom domain / preview URLs are later desired; `OPP-Track` already uses Vercel).
- **CI Pipeline (Planned):** GitHub Actions workflow running on push to `main`:
  1. `npm ci`
  2. Typecheck (`astro check` / `tsc --noEmit`)
  3. Lint
  4. Unit tests
  5. Production build (`astro build`)
  6. Optional Playwright smoke + Lighthouse budget check
- **Security Headers & Privacy:** No third-party tracking scripts, no cookies, no exposed secrets, minimal CSP-friendly static assets.
