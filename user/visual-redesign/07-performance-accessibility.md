# 07 — Performance, Mobile & Accessibility Requirements

> **Rule:** Realism and interactivity must **never** sacrifice LCP speed, mobile battery, or accessibility.

---

## 1. Performance Budgets

| Asset / Metric | Target Budget | Strategy |
| --- | --- | --- |
| **Initial Critical Paint (LCP)** | Immediate static HTML + CSS + inline SVG poster (`< 65 KB` Brotli shell) | **Lazy-load** Three.js & `.glb` only after `requestIdleCallback` / hero visibility |
| **3D Engine JS (optional enhancement)** | `≤ 110 KB` gzipped (tree-shaken `three`) | Dynamic `import()` — zero impact on initial shell or non-WebGL users |
| **Hero `.glb` Model** | `≤ 1.2 MB` compressed (`gltfpack -cc -tc`) | Meshopt + quantized geometry + Brotli on GitHub Pages |
| **Project Card Schematics** | `≤ 2 KB` raw per inline SVG | Pure hand-authored vector primitives — zero raster card photos |
| **CLS (Cumulative Layout Shift)** | `≤ 0.05` | Explicit `aspect-ratio` box on `#hero-showcase` matching poster & WebGL canvas |
| **Idle CPU / GPU** | **Zero** continuous loops when stationary | Render Three.js **on demand** (when dragging, resizing, or during handoff tween) |
| **Constrained Devices** | Crisp SVG poster fallback | Detect `navigator.deviceMemory <= 2`, `saveData`, missing WebGL, or `contextlost` |

---

## 2. Accessibility & Reduced-Motion Contract (WCAG 2.2 AA)

- **Hero 360° Controls:**
  - Dedicated semantic `<div role="region" aria-label="Interactive 360-degree vintage endurance car showcase">`.
  - Focusable orbit handle supporting `ArrowLeft` / `ArrowRight` (`±15°`) and explicit `Reset view` `<button>`.
  - Clear `touch-action: pan-y` so vertical swipe **always** scrolls the page normally.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Skip Three.js auto-orbit & hero-to-road morph animation.
  - Display calm static showcase (or crisp orthographic `master-car.svg`) + stationary road car anchored cleanly.
- **Contrast & Keyboard:**
  - Minimum `4.5:1` normal text, `3:1` large text/controls (all existing tokens pass `4.82:1–18.88:1`).
  - Zero critical/serious `@axe-core/playwright` violations.
  - All decorative SVGs (schematics, road, driving car) marked `aria-hidden="true"` and `pointer-events: none`.
