# Visual Reference Research — portfolio-6606

> **Phase:** 01A — Visual Foundation Research  
> **Scope:** Synthesize verified historical car proportions, line-art craft standards, editorial layout patterns, continuous SVG road mechanics, and accessibility constraints before designing the master racing car.

---

## 1. Historical 1960s–1970s Endurance Racing Car Proportions

Benchmarking three iconic mid-century endurance racing silhouettes from public specifications establishes realistic, timeless proportions (without copying any branded livery or exact car):

| Reference Car | Era | Wheelbase (mm) | Length (mm) | Height (mm) | Length / Height | Wheelbase / Length | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Porsche 917K** (short-tail) | 1969–1971 | 2,300 | 4,120 | 940 | `4.38 : 1` | `0.558` | [Wikipedia — Porsche 917](https://en.wikipedia.org/wiki/Porsche_917) |
| **Porsche 917LH** (long-tail) | 1969–1971 | 2,300 | 4,780 | 920 | `5.20 : 1` | `0.481` | [Wikipedia — Porsche 917](https://en.wikipedia.org/wiki/Porsche_917) |
| **Ferrari 330 P4** | 1967 | 2,400 | 4,185 | 1,000 | `4.19 : 1` | `0.573` | [Ferrari Official — 330 P4](https://www.ferrari.com/en-EN/auto/330-p4) |
| **Ford GT40** | 1964–1969 | 2,413 | 4,064 | 1,029 | `3.95 : 1` | `0.594` | [Wikipedia — Ford GT40](https://en.wikipedia.org/wiki/Ford_GT40) |

### Key Proportional Takeaways to Adopt
- **Ultra-low stance:** Overall height sits roughly `23%–25%` of total body length (classic `~4.1 : 1` to `4.5 : 1` length-to-height ratio for a poised grand-touring endurance silhouette — avoiding exaggerated cartoon squat or tall sedan height).
- **Planting the wheels:** Wheelbase occupies **`~55%–58%`** of total length; front overhang is shorter and drops smoothly, rear overhang is slightly longer with either a clean tapered tail or subtle Kamm-tail drop.
- **High cresting fenders:** Front and rear wheel arches rise cleanly above the low centerline hood/deck, giving instant vintage endurance recognition even as a single-weight monochrome outline.
- **Raked teardrop canopy:** Steeply raked windshield flowing smoothly into a compact central cabin bubble (no tall boxed sedan greenhouse).

---

## 2. Minimalist Automotive Line Drawings & Continuous-Line Craft

### Characteristics Worth Adopting
- **Economy of strokes:** Express volume through the *outer silhouette*, *wheel arches*, *canopy/window aperture*, *beltline crease*, and *minimal wheel centers* — omit rivets, grilles, louvers, stickers, and shadows.
- **Consistent line weight hierarchy:** Primary silhouette slightly heavier than interior detail lines (e.g., `1.75px` primary vs `1.1px` secondary on a crisp `viewBox`), with rounded caps and joins (`stroke-linecap: round`, `stroke-linejoin: round`).
- **Continuous optical flow:** Curves connect with smooth tangent continuity (`C1`/cubic Bezier), avoiding jagged polygon corners or fragmented sketchy dashes.
- **High figure-ground clarity:** Pure black/near-black strokes against a calm white/archival off-white (or inverted dark matte) ground — readable even when scaled down to `~110px`–`140px` wide on mobile screens.

### Elements to Avoid
- Over-detailed blueprint hatching, dimension arrows, callout numbers, or cross-section mechanical clutter.
- Auto-traced frame-by-frame contours (noisy paths, inconsistent proportions, bloated DOM).
- Cartoon proportions (oversized head/wheels, bubbly thick outlines, smiling headlight faces).
- Brand emblems, sponsor roundels, racing numbers, driver helmets, or decorative speed flames.
- Gradients, chrome reflections, drop shadows, or neon glows.

---

## 3. Editorial Portfolio & Continuous Scrolling Road Architecture

### Visual & Layout Patterns Worth Adopting
- **Asymmetric Swiss-inspired editorial rhythm:** Generous negative space, `65ch` max reading measure, tabular numerals for sector indices (`01`–`06`), crisp `1px` hairlines instead of heavy boxed cards.
- **One continuous spine:** A single SVG `<path>` anchors the journey from starting grid to checkered finish, widening calmly into reading bays and narrowing cleanly between sections.
- **Direct SVG component inlining & optimization:** Per [Astro Assets & SVG Docs](https://docs.astro.build/en/guides/images/) and [Astro Experimental SVG Optimizer](https://docs.astro.build/en/reference/experimental-flags/svg-optimizer/), local SVG components inline directly into HTML for zero extra HTTP requests and clean CSS/GSAP DOM targeting, with SVGO stripping editor metadata at build time.

### GSAP ScrollTrigger & MotionPath Best Practices
Verified patterns from [GSAP MotionPathPlugin Docs](https://gsap.com/docs/v3/Plugins/MotionPathPlugin/) and [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/):
- Use `alignOrigin: [0.5, 0.5]` (or bottom-wheel contact baseline aligned precisely on the road rail) so the car never floats off the track.
- Pair `ease: "none"` with `scrub: true` or small smoothing (`0.4–0.6`) for linear, responsive bidirectional scroll feel.
- Use `autoRotate: true` (with calibrated orientation offset matching the car's facing direction) so the car follows curve tangents smoothly.
- Avoid heavy `pin: true` trapping over entire documents; prefer natural native scroll tied directly to DOM anchor coordinates.
- Respect `prefers-reduced-motion` per [MDN `prefers-reduced-motion` Guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) and [MDN Accessible Animation Principles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Seizure_disorders): disable non-essential scrubbing, looping, and rapid panning; present a calm complete static layout.

---

## 4. Desktop vs Mobile Adaptation Strategy

| Dimension | Desktop / Laptop (`≥ 1024px`) | Tablet (`768px–1023px`) | Mobile (`< 768px`) |
| --- | --- | --- | --- |
| Car rendered width | `~140px–180px` side profile | `~110px–135px` | `~72px–92px` (or crisp compact silhouette) |
| Primary outline stroke | `1.75px` (`1.1px` detail) | `1.6px` (`1.0px` detail) | `1.5px` (`0.9px` detail, `vector-effect` optional check) |
| Road geometry | Full S-curves, widened sector bays, chicane, parallel pit lane | Reduced curve amplitude with generous card gutters | Slim continuous left-margin vertical rail (`padding-left >= 2.5rem`) |
| Motion complexity | All 10 states (incl. subtle `drifting` slip at chicane) | Simplified cruising/turning/braking/pit-stop | Smooth linear rail glide + wheel rotation; zero drift slip |
| Text clearance | Asymmetric margins prevent any SVG/text overlap | Same safe-zone rule | Dedicated gutter ensures zero glyphs touch car or road |

---

## 5. Summary of Verified Reference URLs

- Porsche 917 dimensions: https://en.wikipedia.org/wiki/Porsche_917
- Ferrari 330 P4 specs: https://www.ferrari.com/en-EN/auto/330-p4
- Ford GT40 dimensions: https://en.wikipedia.org/wiki/Ford_GT40
- Astro SVG / Assets guide: https://docs.astro.build/en/guides/images/
- Astro SVG Optimizer reference: https://docs.astro.build/en/reference/experimental-flags/svg-optimizer/
- GSAP MotionPathPlugin docs: https://gsap.com/docs/v3/Plugins/MotionPathPlugin/
- GSAP ScrollTrigger docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- MDN `prefers-reduced-motion`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- MDN Animation & Vestibular Accessibility: https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Seizure_disorders
