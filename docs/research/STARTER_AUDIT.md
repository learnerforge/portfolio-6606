# Starter Audit — `stale-spectrum/`

> **Phase:** 01A — Existing Starter Audit & Visual Foundation Research  
> **Audit Date:** 2027-01-01  
> **Constraint:** Read-only audit. No files inside `stale-spectrum/` were moved, renamed, modified, or deleted.

---

## 1. Inventory of Inspected Files

`stale-spectrum/` is a stock Astro `^7.5.8` "basics" starter scaffold committed inside external commit `69c963f623fad463733bfb8a7d0cdf268cccd953`:

- `stale-spectrum/package.json` — `"name": "stale-spectrum"`, `"type": "module"`, `"engines": { "node": ">=22.23.4" }`, single dependency `"astro": "^7.5.8"`.
- `stale-spectrum/astro.config.mjs` — bare `defineConfig({})` (no `site`, `base`, `output`, or SVG optimizer config).
- `stale-spectrum/tsconfig.json` — `{ "extends": "astro/tsconfigs/strict", "include": [".astro/types.d.ts", "**/*"], "exclude": ["dist"] }`.
- `stale-spectrum/AGENTS.md` — generic 22-line Astro documentation snippet (conflicts with root [`AGENTS.md`](../../AGENTS.md) constitution).
- `stale-spectrum/.gitignore` — minimal 24-line template (lacks `.env.*`, `*.pem`/`*.key`, test reports, and raw media exclusions).
- `stale-spectrum/src/layouts/Layout.astro` — minimal 23-line HTML shell (`<title>Astro Basics</title>`).
- `stale-spectrum/src/pages/index.astro` — renders `<Welcome />` only.
- `stale-spectrum/src/components/Welcome.astro` — 218 lines of Astro 7 promotional starter UI.
- `stale-spectrum/src/assets/` — `astro.svg` and `background.svg` (starter artwork).
- `stale-spectrum/public/` — `favicon.svg` and `favicon.ico` (Astro branding).

*(Note: `stale-spectrum/package-lock.json` is tracked; `stale-spectrum/node_modules/` exists locally and is gitignored.)*

---

## 2. Evaluation Across Quality Dimensions

| Dimension | Finding | Verdict |
| --- | --- | --- |
| **Astro Version & Config** | `astro: ^7.5.8` is current and compatible with local Node `v26.15.1` (`>=22.23.4`). However, `astro.config.mjs` is completely unconfigured (`site`, `output`, `experimental.svgOptimizer`). | Version **GOOD** · Config **BARE** |
| **Components & Layouts** | Only `Welcome.astro` and `Layout.astro` exist. `Welcome.astro` is 100% throwaway promo markup with zero portfolio primitives. | **NOT USABLE** |
| **CSS & Design Tokens** | Zero CSS custom properties or token architecture. Heavy hardcoded neon/purple gradients (`#3245ff`, `#bc52ee`, `#d83333`, `#f041ff`), `filter: blur(100px)`, and `backdrop-filter: blur(50px)` directly violate [`AGENTS.md`](../../AGENTS.md) §5. | **CONFLICTS** |
| **TypeScript Config** | `extends: "astro/tsconfigs/strict"` is a clean minimal baseline, though `@astrojs/check` / `typescript` CLI devDependencies are not yet declared. | **USABLE BASELINE** |
| **Dependencies & Scripts** | Zero bloat (`astro` only), standard `dev` / `build` / `preview` / `astro` scripts. Missing `check`, `lint`, `test`, and `build` validation scripts. | **CLEAN BUT INCOMPLETE** |
| **Assets & Public Files** | Contains Astro logo, colorful blurred background SVG, and Astro favicons — none belong in a monochrome vintage racing portfolio. | **UNNECESSARY** |
| **Build Readiness** | *Not executed in Phase 01A (read-only audit).* Structurally valid starter, but wrong directory (nested subfolder rather than repo root). | **NOT TESTED / WRONG ROOT** |
| **Accessibility** | No skip link, no `<header>`/`<nav>`/`<footer>` landmarks, `<a id="news">` sits outside `<main>` with an `<h2>`, `<pre>` nested inside `<code>` inside `<h1>`, no `:focus-visible` styling, no `prefers-reduced-motion` handling. | **POOR** |
| **SEO** | Hardcoded `<title>Astro Basics</title>`. Missing `<meta name="description">`, canonical URL, Open Graph tags, Twitter tags, and `robots.txt`. | **POOR** |
| **Performance** | Minimal JS (0 client bundles), which is good, *except* `filter: blur(100px)` on a fixed full-viewport image and `backdrop-filter: blur(50px)` are unnecessary GPU paint drains. | **MIXED** |
| **Code Quality** | Clean Astro syntax, but starter comments and inline promotional styles need complete removal. | **STARTER ONLY** |
| **Unnecessary Content** | ~100% of `src/` and `public/` (`Welcome.astro`, `astro.svg`, `background.svg`, Astro favicons, `stale-spectrum/AGENTS.md`, `stale-spectrum/README.md`) is unrelated starter scaffolding. | **DISCARD** |

---

## 3. Options Comparison

### Option A — Adopt `stale-spectrum/` as the Application Foundation (Inside Subfolder)
- **Pros:** Already installed on disk (`node_modules/` present); zero re-scaffolding step.
- **Cons:**
  - Keeps an arbitrary auto-generated codename (`stale-spectrum`) at the root of a production portfolio repository.
  - Forces every CI workflow, deployment host (GitHub Pages / Vercel), Playwright config, and developer command to target a nested subdirectory.
  - Duplicates `AGENTS.md`, `README.md`, and `.gitignore` inside a subfolder, inviting confusion and drift.
  - Still requires deleting 100% of starter UI, styles, and assets anyway.
- **Verdict:** **REJECT**

### Option B — Create a Fresh Astro Application at Repository Root *(Recommended)*
- **Pros:**
  - Single clean root matching [`../architecture/ARCHITECTURE.md`](../architecture/ARCHITECTURE.md), standard Astro conventions, GitHub Actions, GitHub Pages, and Vercel with zero path hacks.
  - Uses the root [`AGENTS.md`](../../AGENTS.md), [`README.md`](../../README.md), and strengthened root [`.gitignore`](../../.gitignore) as the single source of truth.
  - Ships zero throwaway starter gradients, logos, blur filters, or Astro promo cards.
  - Lets us pin `astro: ^7.5.8` cleanly and add only strictly justified devDependencies (`@astrojs/check`, `typescript`, etc.) in Phase 01B.
  - `stale-spectrum/` can be removed in a single clean **forward commit** (never rewriting history per `AGENTS.md` §3) once explicitly approved by the user.
- **Cons:** Requires one `npm install` at repository root in Phase 01B (fast on local Node `v26.15.1` / npm `11.21.3`).
- **Verdict:** **RECOMMEND**

### Option C — Extract Selected Configuration from `stale-spectrum/`
- **Pros:** Reuses the verified `astro: ^7.5.8` version baseline and the 5-line `tsconfig.json` (`astro/tsconfigs/strict`).
- **Cons:** There are literally **no** components, layouts, CSS tokens, or visual assets worth extracting — only the 2 config snippets.
- **Verdict:** **SUBSUMED INTO OPTION B** (reference `stale-spectrum`'s version pin & `tsconfig.json` strict preset while scaffolding cleanly at root).

---

## 4. Final Technical Recommendation

**Adopt Option B (Fresh Root Astro 7 Application, reusing `astro/tsconfigs/strict` and `astro: ^7.5.8` baseline) and remove `stale-spectrum/` in a clean forward commit upon Phase 01B approval.**

- **Never** force-push or rewrite Git history to erase `69c963f`.
- **Keep** `stale-spectrum/` untouched until the user explicitly approves Phase 01B execution.
