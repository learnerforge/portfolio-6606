# Animation Engine Architecture — portfolio-6606

> **Purpose:** Technical design of the client-side motion controller coordinating the master vintage racing car, continuous road drawing, bidirectional scrolling, responsive breakpoints, and `prefers-reduced-motion`.  
> **Companion Specs:** [`ROAD_SYSTEM.md`](ROAD_SYSTEM.md) · [`../animation/STORYBOARD.md`](../animation/STORYBOARD.md) · [`../animation/MOTION_SPECIFICATIONS.md`](../animation/MOTION_SPECIFICATIONS.md)

---

## 1. Core Principles

1. **Native Scroll First:** No wheel/touch hijacking, no fake smooth-scroll containers replacing `window.scrollY`.
2. **Bidirectional Determinism:** Scrolling upward reverses every progress-driven motion cleanly back to its exact prior state.
3. **One Master Controller:** Single GSAP initialization module (`src/motion/timeline.ts`) prevents competing ScrollTriggers and memory leaks.
4. **Static-First Safety:** If JavaScript fails or is disabled, the full road outline, parked car, and all editorial content remain cleanly visible and usable.
5. **GPU-Friendly Only:** Animate `transform`, `opacity`, and bounded `stroke-dashoffset`. Zero layout property thrashing (`top`, `left`, `width`, `height`) during scroll frames.

---

## 2. Engine Modules (`src/motion/`)

| Module | Responsibility |
| --- | --- |
| `carStates.ts` | Pure typed table defining the 10 car states (`idle`, `ignition`, `acceleration`, `braking`, `turning`, `cornering`, `drifting`, `gear-shifting`, `pit-stop`, `final-lap`) and their bounded numeric micro-transform targets |
| `roadGeometry.ts` | Reads `[data-road-anchor]` DOM rects and builds the single continuous SVG `<path>` string + sector metadata for the current viewport class |
| `timeline.ts` | Registers `ScrollTrigger` + `MotionPathPlugin`, constructs the scrubbed master timeline inside `gsap.matchMedia()`, handles wheel rotation synchronization, debounced `ResizeObserver` rebuilds, and clean teardown |
| `reducedMotion.ts` | Forces instant calm resting state (full road visible, car parked statically at hero/section anchor, zero scroll scrubs, zero pulsing strokes) |

---

## 3. Lifecycle Flow

```text
DOM Ready + Webfonts Ready (or fallback timeout)
        │
        ▼
Check gsap.matchMedia():
  ├── (prefers-reduced-motion: reduce) ──► reducedMotion.ts (static complete layout)
  ├── (min-width: 1024px)              ──► Full curve road + MotionPath + autoRotate + micro-states
  ├── (min-width: 768px)               ──► Reduced curve amplitude + gentle rotation
  └── (max-width: 767px)               ──► Simplified vertical margin rail + linear glide
        │
        ▼
Compute road <path> from live [data-road-anchor] rects
        │
        ▼
Build single scrubbed ScrollTrigger timeline:
  - Road stroke reveal (`stroke-dashoffset`) synced ahead of car
  - Car position & tangent (`MotionPathPlugin`) synced to scroll progress
  - Wheel rotation coupled monotonically to path arc length (reverses naturally on scroll up)
  - Car state transitions interpolated cleanly across normalized scroll zones [0..1]
        │
        ▼
On debounced resize / content height change:
  - Save normalized progress -> rebuild path -> refresh ScrollTrigger -> restore exact position
```

---

## 4. Wheel Rotation Coupling

Instead of an idle `requestAnimationFrame` timer spinning wheels endlessly, wheel angle couples directly to the car's arc-length travel along the road:

\[
\theta_{\text{wheel}}(p) = \frac{p \cdot L_{\text{road}}}{r_{\text{wheel}}} \cdot \frac{180^\circ}{\pi}
\]

- Scrolling **down** (`p` increases) → wheels rotate forward proportionally.
- Scrolling **up** (`p` decreases) → wheels rotate backward identically.
- Stopping scroll → **zero CPU/GPU work**.

*(If a subtle engine-ignition micro-vibration runs once on initial load, it is strictly time-bounded and disabled under `prefers-reduced-motion`.)*

---

## 5. Responsive Degradation & Error Guardrails

- **No NaN / Infinity Paths:** Validate all anchor coordinates before updating the SVG `d` attribute; fall back to previous valid path if layout reports zero dimensions.
- **No Unbounded Scrub Cost:** Throttle resize recalculations (e.g., 150 ms debounce) rather than rebuilding on every pixel resize event.
- **No Infinite Loops:** Once the one-shot `ignition` intro completes, zero idle JS loops remain active.
- **Clean Disposal:** Every `matchMedia` branch returns a teardown function reverting inline GSAP styles cleanly when switching viewport classes or orientation.
- **Target Frame Budget:** Aim for smooth 60 fps scroll on mid-range laptops (to be measured empirically in Phase 05–07 via DevTools Performance trace and Lighthouse — never assumed).
