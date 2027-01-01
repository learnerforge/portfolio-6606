# Design System Blueprint — portfolio-6606

> **Status:** Preliminary token specification for Phase 01 implementation (`src/styles/tokens.css`).  
> **Ground Polarity:** Light Editorial recommended default — final polarity awaiting owner sign-off before Phase 01 build.

---

## 1. Color Tokens (Monochrome System)

### Option A — Light Editorial (Recommended Default)

| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#F8F8F6` | Page ground (soft archival paper, reduces harsh glare) |
| `--bg-surface` | `#FFFFFF` | Subtle elevated card surface (no heavy shadows) |
| `--ink-primary` | `#111111` | Headings, master car outline, primary actions |
| `--ink-secondary` | `#444444` | Body copy (WCAG AAA/AA compliant against `#F8F8F6`) |
| `--ink-muted` | `#6B6B6B` | Metadata, sector labels, captions (verify ≥ 4.5:1 contrast) |
| `--rule-strong` | `#1F1F1F` | Starting grid, finish bar, primary borders |
| `--rule-subtle` | `#D8D8D4` | Card dividers, hairline grid ticks |
| `--road-edge` | `#2B2B2B` | Continuous road outer rails |
| `--road-center` | `#9A9A96` | Subtle dashed centerline / MotionPath guide |
| `--focus-ring` | `#111111` | High-contrast keyboard `:focus-visible` outline (`2px solid`, `3px` offset) |
| `--accent-signal` | *(optional / none by default)* | Reserved only if owner approves one functional cue (e.g., `#B8292F` brake/ignition indicator) |

*(If Dark Matte Option B is chosen in Phase 01, canvas/surface invert to `#0D0D0D` / `#151515` and inks invert to `#F2F2EE` / `#B8B8B2` / `#8C8C88`, preserving identical contrast ratios.)*

---

## 2. Typography Scale

**Pairing Philosophy:** One clean neo-grotesk editorial sans-serif for display & reading + one crisp technical monospace for sector markers, dates, commit/repo tags, and telemetry rules. Use system fallback stacks first or a single optimized self-hosted WOFF2 subset to guarantee zero CLS.

| Role | Token | Size (`clamp`) | Line Height | Tracking | Font Family |
| --- | --- | --- | --- | --- | --- |
| Display Hero | `--text-hero` | `clamp(2.5rem, 6vw, 5.25rem)` | `1.02` | `-0.03em` | Editorial Sans |
| Section Title | `--text-h2` | `clamp(1.75rem, 3.2vw, 2.75rem)` | `1.12` | `-0.02em` | Editorial Sans |
| Project Title | `--text-h3` | `clamp(1.25rem, 1.8vw, 1.5rem)` | `1.25` | `-0.015em` | Editorial Sans |
| Body Copy | `--text-body` | `1rem` (`16px` base) | `1.65` | `0` | Editorial Sans |
| Technical Meta / Label | `--text-mono-sm` | `0.75rem` (`12px`) | `1.4` | `0.06em` (uppercase) | Technical Mono (`tabular-nums`) |
| Telemetry Index | `--text-mono-xs` | `0.6875rem` (`11px`) | `1.2` | `0.08em` | Technical Mono (`tabular-nums`) |

- **Reading Measure:** Body paragraphs capped at `max-width: 65ch`.
- **No Text Under `11px`:** Preserves legibility across laptop and mobile screens.

---

## 3. Stroke & Line-Art Tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `--stroke-car-primary` | `1.75px` | Master car outer silhouette & wheels (crisp at 1x and Retina) |
| `--stroke-car-detail` | `1.1px` | Cockpit contour, wheel spokes, exhaust strokes |
| `--stroke-road-edge` | `1.25px` | Outer continuous road boundaries |
| `--stroke-road-center` | `1px` (`stroke-dasharray: 6 10`) | Road centerline / MotionPath track |
| `--stroke-hairline` | `1px` | Editorial dividers, sector ticks, card borders |

All outline paths use `stroke-linecap: round`, `stroke-linejoin: round`, and `fill: none`.

---

## 4. Spacing, Radius & Elevation

- **Spacing Scale (`8px` grid with `4px` micro-step):** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`, `128px`.
- **Border Radius:** Minimal technical crispness (`0px`–`2px` for cards, hairlines, and buttons — avoid bubbly SaaS pills except compact status tags where warranted).
- **Elevation:** Flat editorial layers separated by whitespace and `1px` rules — **no drop shadows**.

---

## 5. Responsive Breakpoints

| Name | Width Range | Layout & Road Behavior |
| --- | --- | --- |
| Mobile Portrait | `< 600px` | Single column, left-margin road rail (`padding-left >= 2.5rem`), simplified vertical glide |
| Mobile Landscape | `600px–767px` (short height) | Compact vertical padding, hero fits cleanly without clipping, simplified rail |
| Tablet | `768px–1023px` | 1–2 column grids, gentler road curve amplitude |
| Laptop | `1024px–1365px` | Full asymmetric layout, continuous curved road & sector bays |
| Desktop | `≥ 1366px` | Max container `1280px`–`1360px` with generous outer breathing room |

---

## 6. Accessibility Requirements

- Minimum **4.5:1** contrast for normal text, **3:1** for large text and essential UI boundaries.
- Visible `:focus-visible` outlines on every link, button, and skip link.
- Keyboard skip link (`Skip to main content`) as first focusable element.
- Decorative car & road SVGs strictly `aria-hidden="true"` and `pointer-events: none`.
- Full content parity under `prefers-reduced-motion: reduce`.
