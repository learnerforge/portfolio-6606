# 04 — Hero-to-Road Transition & Actual Car-on-Road Motion Architecture

> **Core Rule:** **One GSAP ScrollTrigger architecture.** Never run two competing animation loops. Never animate an invisible dot while leaving the car stationary.

---

## 1. Two-Phase Single-Vehicle Continuity

```mermaid
flowchart LR
  S0["Hero Stationary Stage\n(3D 360° Showcase / SVG Poster)"] -->|"Scroll 0% -> 8%\n(Handoff Phase)"| S1["Exact Side-Profile Match\n+ Crossfade & Scale Bridge"]
  S1 -->|"Scroll 8% -> 94%\n(Circuit Phase)"| S2["Single #journey-car\ndrives #road-centerline\n(tangent + wheel spin + 10 states)"]
  S2 -->|"Scroll 94% -> 100%\n(Finish Bay)"| S3["Checkered Finish Line\n(Braking -> parked Idle)"]
```

### The Hero-to-Road Handoff (Eliminating Instant Disappear/Reappear)
1. **Scroll `0% → 4%`:** Hero 360° viewer smoothly orbits back to pure orthographic **right-facing side profile**, matching the exact aspect & orientation of `master-car.svg`.
2. **Scroll `4% → 8%`:** The hero showcase container subtly scales/translates downward toward the road's **Starting Grid bay** (placed cleanly in whitespace *below* the hero copy, never over text!), fading from `opacity: 1 → 0` over the exact same progress interval where `#journey-car` fades `opacity: 0 → 1` directly onto the road's starting anchor.
3. **Scroll `8% → 100%`:** **Exactly one visible car** (`#journey-car`) drives smoothly along the `C1`-continuous `#road-centerline` with:
   - Exact `getPointAtLength(p * L)` positioning (1:1 SVG-to-wrapper pixel mapping).
   - Smooth road tangent orientation (`atan2` heading).
   - Independent circular wheel rotation coupled monotonically to arc length.
   - All 10 existing car states (`idle`, `ignition`, `acceleration`, `turning`, `braking`, `cornering`, `gear-shifting`, `drifting`, `pit-stop`, `final-lap`).
4. **Reverse Scroll (`100% → 0%`):** Every single phase reverses symmetrically back up the road and smoothly re-enters the stationary hero showcase!

---

## 2. Eliminating Car-Over-Text Collisions (`DEF-02`)

Instead of floating `#journey-car` directly across text lines:
- **Desktop (`≥ 1024px`):** Reserve explicit outer vertical track gutters (`~11%` left/right margins) and clean horizontal **section transition bays** (`padding-block >= 6rem`) where the road curves diagonally between major section blocks (`Hero → About → Featured Work → Lab Builds → Collaborations → Capabilities → Contact`).
- **Hero Starting Anchor:** Anchored **below** the hero CTAs/showcase divider, **never** on top of `STARTING GRID · LEARNERFORGE`.
- **Contact Finish Bay:** Anchored in a clean dedicated **finish-line lane** directly above the 3 contact cards (never crossing `Finish Line & Links` subtitle text).
- **Mobile (`360px–767px`):** Road runs strictly inside a dedicated **`3.75rem` left margin rail**, car width tuned cleanly (`44–48px`), zero overlap with card text or headings!

---

## 3. Single Source of Truth for Coordinate Systems

- Reuse existing `src/motion/roadGeometry.ts` (`C1`-continuous shared-handle cubic Bézier math — already proven `8/8 PASS`!).
- Preserve `src/motion/carStates.ts` (all 10 states — already proven `3/3 PASS`!).
- Keep `svg.getBoundingClientRect()` synchronous flush inside `syncRoadSvg()` + debounced `ResizeObserver` so window resize, font load, or mobile orientation change never desyncs car position from road path.
- Under `prefers-reduced-motion: reduce`: Hero shows clean stationary showcase (no auto-orbit, no transition fade), `#journey-car` rests cleanly parked at the checkered finish or starting bay with zero scroll-scrubbing.
