# Asset Register — `portfolio-6606`

> **Snapshot Verified:** 2027-01-02  
> **Rule:** Every asset listed below was verified on disk. Zero fabricated assets. Reference-only files stay strictly outside `src/` and `public/` per [`AGENTS.md`](../AGENTS.md) §8 and [`ASSET_PIPELINE.md`](../docs/architecture/ASSET_PIPELINE.md).

---

## 1. Verified Existing Assets (Local / Tracked)

| Asset ID | Path | Category | Format | Dimensions / Size | Tracked in Git? | Classification | Provenance & License | Intended Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `SVG-ROAD-01` | `src/motion/roadGeometry.ts` + `src/components/visual/MasterRoad.astro` | Continuous transforming road | Pure TS + Astro inline SVG | Dynamic `viewBox`, single `M` command | **Yes** (Stage D) | **Production** | Original repository code; **8/8** unit tests `PASS` | Continuous responsive spine linking Stages 0–7 |
| `SVG-CAR-01` | `src/assets/master-car.svg` | Master production car rig (9 `<g>` groups) | Hand-authored inline SVG | `viewBox="0 0 400 140"`, `5,383` B raw / `1,666` B gzipped | **Yes** (Stage C) | **Production** | Original manual vector derived from `REF-CAR-01` (`s=0.325023`, collinear equal `<circle r="33.5">` wheels at `(97, 84.5)` & `(301, 84.5)`) | Hero, continuous road travel, all 10 GSAP states |
| `ICON-FAV-01` | `public/favicon.svg` | Browser tab monochrome wheel mark | Hand-authored SVG | `viewBox="0 0 32 32"`, `483` B raw / `254` B gzipped | **Yes** (Stage C) | **Production** | Original vector motif derived from master wheel | Browser tab favicon |
| `REF-CAR-01` | `reference-media/master-car-ref-01.jpg` | Generated reference image | JPEG (`image/jpeg`) | `1344 × 756` (`16:9`), `249,998` B | **No** (gitignored) | **Reference-only** (never bundled) | Generated 2027-01-01 via built-in `image-generator` (Nano Banana) using [`MASTER_CAR_GENERATION_PROMPT.md`](../docs/design/MASTER_CAR_GENERATION_PROMPT.md); scored `28.5/30` in [`CAR_REFERENCE_EVALUATION.md`](../docs/design/CAR_REFERENCE_EVALUATION.md) | Proportional guide (immutable) |
| `REF-LOG-01` | `reference-media/provenance.md` | Local provenance note | Markdown | Local file | **No** (gitignored) | **Reference-only** | Local session log | Records `REF-CAR-01` source & PIL measurements |
| `LEGACY-01` | `stale-spectrum/public/favicon.svg` | Starter icon | SVG | `749` B | Yes (`69c963f`) | **Legacy / Discard** | Stock Astro starter | Do not reuse; remove with `stale-spectrum/` in Stage E |
| `LEGACY-02` | `stale-spectrum/public/favicon.ico` | Starter icon | ICO | `655` B | Yes (`69c963f`) | **Legacy / Discard** | Stock Astro starter | Do not reuse; remove with `stale-spectrum/` in Stage E |
| `LEGACY-03` | `stale-spectrum/src/assets/astro.svg` | Starter graphic | SVG | `2,914` B | Yes (`69c963f`) | **Legacy / Discard** | Stock Astro starter | Do not reuse; remove with `stale-spectrum/` in Stage E |
| `LEGACY-04` | `stale-spectrum/src/assets/background.svg` | Starter graphic | SVG | `1,454` B | Yes (`69c963f`) | **Legacy / Discard** | Stock Astro starter | Do not reuse; remove with `stale-spectrum/` in Stage E |

### Assets Confirmed NOT Present
- **Videos (`.mp4`, `.mov`, `.webm`):** None on disk or tracked.
- **Webfonts (`.woff2`):** None bundled yet.
- **Photography / headshots:** None (prohibited by [`AGENTS.md`](../AGENTS.md) §1).

---

## 2. Planned Production Assets (Remaining)

| Planned ID | Target Path | Category | Format | Target Budget | Stage | License / Origin |
| --- | --- | --- | --- | --- | --- | --- |
| `FONT-01` | System stack (default) OR self-hosted WOFF2 subset | Typography | WOFF2 / System | `0 KB` (system) or `≤ 60 KB` subset | Stage E (`PENDING DECISION`) | SIL OFL if self-hosted |
| `ICON-UI-01` | Inline minimal stroke glyphs (external link arrow, menu, close) | UI icons | Inline SVG | `≤ 0.5 KB` each | Stage F | Hand-authored minimal strokes (avoid icon-pack bloat) |

---

## 3. Asset Governance Rules

1. **No raw video or raster reference in `src/` or `public/`** — verified by `.gitignore` and Stage H/I checks.
2. **No blind auto-tracing** — `SVG-CAR-01` must be manually reconstructed with clean Bezier paths and exact circular `<circle>` wheel primitives.
3. **Update this register immediately** whenever any file enters `reference-media/`, `src/assets/`, `src/components/visual/`, or `public/`.
