# 03 — Hero Experience & Stationary 360° Showcase Spec

> **Goal:** Eliminate `DEF-01` & `DEF-05` — give the hero an unmistakable, studio-grade automotive focal point that never touches the heading, tagline, or CTA buttons.

---

## 1. Layout Composition

### Desktop / Laptop (`≥ 1024px`) — Asymmetric 2-Column Stage (`12`-col Swiss grid)
```text
+--------------------------------------------------------------------------+
|  LEARNERFORGE / 6606                         ABOUT WORK LAB ... CONTACT  |
+--------------------------------------------------------------------------+
|  [Cols 1–5: Editorial Copy]          [Cols 6–12: Dedicated 360° Stage]   |
|  STARTING GRID · HYDERABAD           +--------------------------------+  |
|                                      |   Stationary 360° Car Canvas   |  |
|  Ganesh Bakkera                      |   (soft studio light + ground  |  |
|  AI/ML student · Software &          |    contact shadow + drag hint) |  |
|  data systems · Practical eng.       +--------------------------------+  |
|                                      [ <  Drag to orbit 360°  > ] [Reset]|
|  [SELECTED WORK] [GITHUB ↗] [CONTACT]                                    |
+--------------------------------------------------------------------------+
|              ─── Road circuit entry begins cleanly below ───             |
+--------------------------------------------------------------------------+
```

### Tablet (`768px–1023px`) & Mobile (`360px–767px`) — Stacked Clean Flow
1. Eyebrow + `<h1>` (`Ganesh Bakkera`) + tagline + CTAs (immediately legible above the fold, zero obstruction).
2. Dedicated full-width `16 : 9` / `2 : 1` 360° Showcase frame directly beneath CTAs with touch-drag enabled (horizontal swipe rotates car; vertical scroll **never hijacked!**).
3. Continuous road circuit starts **cleanly below** the hero showcase divider.

---

## 2. Interaction Contract

| Input | Behavior |
| --- | --- |
| Mouse drag (horizontal) | Orbits azimuth smoothly `0°–360°` with gentle inertia damping; subtle elevation clamped (`6°–28°`) so user never flips under floor |
| Touch drag (horizontal) | Same orbit (`touch-action: pan-y` so vertical page scroll **always** works naturally!) |
| Keyboard (`ArrowLeft` / `ArrowRight`) | Rotates car in crisp `15°` increments when showcase stage has focus |
| `Reset` button | Returns smoothly to hero default 3/4 front-right showcase angle (`~35°` azimuth, `14°` elevation) |
| Idle / `prefers-reduced-motion` | Stationary at clean 3/4 studio angle (or crisp side-profile SVG fallback); zero auto-spinning loop under reduced motion |
| Scroll down begins (`0% → 8%`) | Camera gently eases to pure side profile (`90°` azimuth, `0°` elevation) while triggering the **Hero-to-Road Handoff** (see [`04-road-motion-architecture.md`](04-road-motion-architecture.md)) |

---

## 3. Lighting, Proportions & Ground Shadow

- **Color Polarity:** Seamless match to `#F8F8F6` archival Light Editorial ground (transparent WebGL canvas over page background — zero ugly grey box!).
- **Studio Rig (Three.js):**
  - Overhead soft rectangular key light + cool fill + subtle rim edge separating dark rear haunch from white ground.
  - Ultra-subtle baked radial contact shadow ellipse beneath the tires (`opacity: 0.16–0.22`) grounded at `y = 0`.
- **No Unnecessary Chrome:** Minimal monochrome controls beneath canvas (`11px` mono uppercase, high contrast `≥ 4.5:1`, crisp `:focus-visible` ring).
