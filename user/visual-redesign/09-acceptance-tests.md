# 09 — Acceptance Test Matrix (Stages K–S)

> **Rule:** A passing build is **never** proof of a passing visual implementation. Real browser screenshots at all 5 viewports are mandatory.

## 1. Required Viewport Matrix
1. Desktop: `1440 × 900`
2. Laptop: `1280 × 720`
3. Tablet: `768 × 1024`
4. Mobile Portrait: `390 × 844`
5. Mobile Landscape / Small Mobile: `360 × 800`

## 2. Mandatory Functional & Visual Test Cases

| ID | Test Case | Pass Criterion |
| --- | --- | --- |
| `TC-01` | Initial hero state (all 5 viewports) | Dedicated showcase displays car cleanly with **zero overlap** on `<h1>`, eyebrow, tagline, or CTAs |
| `TC-02` | 360° hero rotation | Mouse drag, horizontal touch drag (`pan-y` preserves scroll), `ArrowLeft`/`ArrowRight`, and `Reset` update angle smoothly |
| `TC-03` | Constrained / no-WebGL fallback | Crisp static `master-car.svg` poster renders cleanly with zero JS errors or blank box |
| `TC-04` | Hero-to-road transition (`0% → 8%`) | Smooth continuous orbit-to-side-profile crossfade/handoff; zero abrupt vanish/pop |
| `TC-05` | Single driving car & centerline lock | Exactly `1` visible driving car on road; center tracks `#road-centerline` accurately at `25%`, `50%`, `75%`, `100%` |
| `TC-06` | Wheel rotation & 10 states | Wheel transform rotates proportionally to scroll arc length; `data-car-state` transitions properly |
| `TC-07` | Reverse scrolling (`100% → 0%`) | Car reverses smoothly up road, wheels spin backward, transitions cleanly back into hero showcase |
| `TC-08` | Card readability & clearance | Zero car overlap across headings, project titles, or buttons; every card displays bespoke monochrome SVG visual |
| `TC-09` | Project card hover & focus | Crisp monochrome border shift & visible `:focus-visible` ring on keyboard Tab |
| `TC-10` | `prefers-reduced-motion: reduce` | Stationary hero + parked road car, zero auto-spin, zero active scroll scrubs |
| `TC-11` | Zero overflow & zero errors | `scrollWidth <= innerWidth`, `0` console errors, `0` page errors across all 5 viewports |
| `TC-12` | Accessibility (`@axe-core/playwright`) | `0` critical and `0` serious violations |
| `TC-13` | Live base-path integrity | All assets/models/favicons return HTTP `200` under `/portfolio-6606/` on GitHub Pages |
