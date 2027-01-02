# 02 — 360° Car Showcase Technology Research

> **Question:** What is the cleanest, fastest, most reliable way to deliver a realistic, interactive **360-degree vintage endurance racing car showcase** in the hero without destroying mobile performance or violating accessibility?

---

## 1. Option Comparison Matrix

| Criterion | Option A: Three.js (Tree-Shaken Custom) + Optimized `.glb` | Option B: Google `<model-viewer>` + `.glb` | Option C: 360° WebP/AVIF Image Sequence (36–72 frames) | Option D: 2D SVG Side Profile Only (Current) |
| --- | --- | --- | --- | --- |
| **True 360° Orbit / Perspective** | **Yes** (smooth continuous azimuth/elevation, crisp lighting) | **Yes** (out-of-the-box orbit & damping) | Pseudo-360° (discrete azimuth steps, fixed elevation) | **No** (single flat angle) |
| **JS Runtime Bundle (gzip)** | **~60–110 KB** (tree-shaken `WebGLRenderer`, `GLTFLoader`, `MeshoptDecoder`) | ~250–260 KB monolithic web component | **~0–4 KB** custom drag scrubber | **0 KB** |
| **Asset Payload** | **0.4–1.8 MB** single `.glb` (Meshopt + quantized + KTX2/WebP) | **0.4–1.8 MB** single `.glb` | **2–8 MB+** across 36–72 frames (heavy mobile requests) | `1.7 KB` gzipped |
| **Lighting & Ground Shadow** | Full real-time monochrome studio rig + soft contact shadow | Built-in neutral IBL + `shadow-intensity` | Pre-baked in Blender/render (cannot change dynamically) | None |
| **Hero-to-Road Transition** | Smooth scale/fade/camera-swing handoff into matching SVG/road side view | Harder (Shadow DOM blocks custom shader/camera handoff) | Easy frame snap to `90°` side profile → crossfade to road SVG | Instant |
| **Mobile / Constrained Device Risk** | Moderate (requires WebGL check + lightweight fallback) | Moderate-high parse/TBT (`~200–240 ms`) | Very low GPU risk, **high bandwidth cost** | None |
| **Asset Sourcing & Licensing Risk** | **Must** supply/license a clean original `.glb` (Blender / CC0 / custom) | Same `.glb` requirement | Same 3D model needed to render clean consistent frames! | Already owned (`master-car.svg`) |
| **Accessibility** | Custom `aria-label` + keyboard arrow rotation + static fallback | Built-in keyboard focus & AR fallback | Needs ARIA slider/buttons + static fallback | Static `aria-hidden` |

*Sources: [meshoptimizer / gltfpack](https://meshoptimizer.org/gltf/), [model-viewer docs](https://modelviewer.dev/), [motion3d.dev comparison](https://motion3d.dev/).*

---

## 2. GLB Optimization Pipeline (If Choosing Option A or B)

```bash
# Optimize geometry, quantize attributes, merge nodes, compress textures (WebP/KTX2)
gltfpack -i source-car.glb -o public/models/endurance-car.glb -cc -tc
```

- **Prefer Meshopt (`EXT_meshopt_compression`) over Draco** for web portfolios:
  - Lighter WASM decoder footprint and much faster decode (`3–6 GB/s`) than Draco (`~250–345 KB`).
  - Pairs naturally with GitHub Pages **Brotli/Gzip** transport compression.
  - Compresses animations/morph targets too if added later.
- **Target asset budget:** `≤ 1.2 MB` compressed `.glb` (lazy-loaded on hero idle/intersection, **never** blocking initial LCP paint of the heading & CTAs!).
- **Materials for monochrome aesthetic:** Matte satin archival finish (`metalness: 0.25–0.45`, `roughness: 0.35–0.55`), dark graphite tires (`roughness: 0.85`), tinted cockpit glass, soft radial contact-shadow plane — matching the Swiss monochrome editorial palette.

---

## 3. Recommended Strategy (Progressive Two-Tier Architecture)

1. **Primary Showcase (Desktop & Capable Mobile):** **Option A — Lazy-loaded, tree-shaken Three.js** (`<div id="hero-showcase">`) rendering one optimized Meshopt `.glb` vintage endurance prototype with studio lighting, soft contact shadow, drag/touch/wheel-independent azimuth orbit, keyboard `ArrowLeft`/`ArrowRight` rotation, and smooth camera swing to exact `side-profile` heading before handing off to the road SVG.
2. **Zero-Delay Poster & Graceful Fallback (LCP / No-WebGL / Reduced Motion / Constrained Devices / Before GLB Ready):** **Crisp high-resolution orthographic `master-car.svg` plate** rendered instantaneously on frame 0 with subtle CSS ground-shadow rule.
3. **Why NOT commit to a 36–72 frame image sequence right now:** It *still* requires authoring/licensing a 3D model first to render consistent frames, while shipping **3×–6× more bytes** over mobile networks and lacking continuous lighting/camera swing.

### Asset Sourcing Prerequisite (Stage K Gate)
**CRITICAL:** Do **not** commit copyrighted/trademarked Porsche 917 CAD files without clear license. In **Stage K**, choose one clean legal path:
1. Original **Blender-modeled** vintage endurance prototype (CC0 / self-authored, matching `master-car.svg` proportions).
2. Verified **CC0 / CC-BY** unbranded retro Le Mans prototype `.glb` with proper attribution logged in `user/ASSET_REGISTER.md`.
3. **Intermediate Option (if no `.glb` is ready immediately):** Pre-rendered **18–24 frame WebP turntable** stored in `public/models/turntable/` as a stopgap until the `.glb` lands — keeping the hero component interface identical.
