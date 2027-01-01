# System Architecture — portfolio-6606

> **Purpose:** Authoritative blueprint for how content, inline vector geometry, scroll-linked motion, testing, and static deployment fit together.  
> **Companion Specs:** [`ASSET_PIPELINE.md`](ASSET_PIPELINE.md) · [`ANIMATION_ENGINE.md`](ANIMATION_ENGINE.md) · [`ROAD_SYSTEM.md`](ROAD_SYSTEM.md) · [`../TECH_STACK.md`](../TECH_STACK.md)

---

## 1. High-Level Layered Model

```text
+-------------------------------------------------------------------+
| 1. Semantic HTML & Verified Content (Astro SSG + typed src/data/) |
|    - Fully readable without JS, CSS animation, or SVG rendering   |
|    - Zero client framework hydration in base shell                |
+-------------------------------------------------------------------+
| 2. Visual Vector Layer (Inline SVG — aria-hidden, pointer-events) |
|    - MasterRoad.astro: single continuous transforming path        |
|    - MasterCar.astro: single canonical vintage endurance car rig  |
+-------------------------------------------------------------------+
| 3. Motion Orchestration Layer (TypeScript + GSAP)                 |
|    - ScrollTrigger (bidirectional scrub, native scroll only)      |
|    - MotionPathPlugin (car follows road centerline)               |
|    - gsap.matchMedia() (breakpoints + prefers-reduced-motion)     |
+-------------------------------------------------------------------+
| 4. Quality & Delivery Layer                                       |
|    - Typecheck, lint, unit tests, Playwright E2E, axe, Lighthouse |
|    - Pure static dist/ deployed via GitHub Actions                |
+-------------------------------------------------------------------+
```

## 2. Planned Repository Structure (Scaffolded Only in Phase 01+)

```text
portfolio-6606/
├── astro.config.mjs             # Static output, strict build settings
├── tsconfig.json                # Strict TypeScript rules
├── package.json                 # Minimal dependencies only
├── public/
│   ├── favicon.svg              # Monochrome mark derived from master motif
│   └── robots.txt
├── src/
│   ├── styles/
│   │   ├── tokens.css           # Monochrome palette, type scale, spacing, strokes
│   │   ├── base.css             # Reset, focus visibility, reduced-motion base
│   │   └── layout.css           # Grid, reading measure, z-index layer contract
│   ├── data/
│   │   ├── profile.ts           # Typed identity & principles (VERIFIED only)
│   │   ├── projects.ts          # Original & collaborative projects + evidence URLs
│   │   └── capabilities.ts      # Evidence-backed technical domains
│   ├── components/
│   │   ├── layout/              # BaseLayout, Header, Footer
│   │   ├── visual/              # MasterCar, MasterRoad (decorative SVG rigs)
│   │   ├── sections/            # Hero, About, Featured, Lab, Collabs, Stack, Contact
│   │   └── ui/                  # ProjectCard, SectionHeading, Badge, TelemetryRule
│   ├── motion/
│   │   ├── carStates.ts         # Deterministic 10-state parameter map
│   │   ├── roadGeometry.ts      # Breakpoint-aware SVG path generator from DOM anchors
│   │   ├── timeline.ts          # GSAP ScrollTrigger + MotionPath master timeline
│   │   └── reducedMotion.ts     # Static resting layout fallback & cleanup
│   └── pages/
│       └── index.astro          # Single continuous editorial journey
├── tests/
│   ├── unit/                    # Schema provenance, road math, state invariants
│   └── e2e/                     # Playwright responsive, scroll, reduced-motion, a11y
└── docs/                        # Structured project documentation
```

## 3. Z-Index & Pointer Layer Contract

| Layer | `z-index` | Pointer Events | Accessibility |
| --- | --- | --- | --- |
| Document Ground | `0` | `auto` | Normal DOM |
| Continuous Road SVG | `1` | `none` | `aria-hidden="true"` |
| Master Racing Car SVG | `2` | `none` | `aria-hidden="true"` |
| Editorial Content & Cards | `10` | `auto` | Full keyboard/SR tree |
| Header Navigation & Skip Link | `50` | `auto` | Landmark `<header>` + `<nav>` |

**Invariant:** No animated SVG layer may ever intercept clicks, obscure text, or participate in tab order.

## 4. Content & Provenance Architecture

Every portfolio data record uses strict TypeScript discriminated unions derived from [`../developer-profile/PROFILE.md`](../developer-profile/PROFILE.md) and [`../developer-profile/PROJECT_INVENTORY.md`](../developer-profile/PROJECT_INVENTORY.md):

- `ownership`: `'original' | 'collaborative-fork'`
- `verificationStatus`: `'VERIFIED' | 'USER_CONFIRMATION_REQUIRED'` (items marked `UNKNOWN` cannot compile into production arrays)
- `evidenceUrls`: non-empty `readonly string[]` linking to GitHub repos, READMEs, or source files
- Zero runtime API calls, zero backend, zero tracking cookies.

## 5. Deployment & CI Architecture

- **Build output:** Pure static HTML/CSS/SVG/minimal JS in `dist/`.
- **Primary target:** GitHub Pages via `.github/workflows/ci.yml` + Pages deploy action (or Vercel if preferred by owner).
- **CI gates (Phase 07):** `npm ci` → typecheck → lint → unit tests → `astro build` → Playwright smoke & link checks.
- **Security posture:** Static assets only; no secrets, no dynamic backend endpoints, clean CSP compatibility.

## 6. Architectural Decisions Record (Phase 00)

| Decision | Rationale |
| --- | --- |
| Astro static output over React SPA | Matches content-first editorial portfolio; minimal JS bundle; clean imperative GSAP host |
| Single master `<g>` car + single `<path>` road | Guarantees visual consistency and prevents disconnected decorative tracks (`AGENTS.md` §§5–6) |
| DOM-anchored road geometry | Prevents curve/card desynchronization across fonts, viewports, and content edits |
| Reference media excluded from `src/` and `public/` | Prevents bundle bloat and enforces `AGENTS.md` §8 |
| No native scroll hijacking | Preserves browser accessibility, momentum, keyboard scroll, and anchor navigation (`AGENTS.md` §10) |
