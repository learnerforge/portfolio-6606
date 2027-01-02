# 11 — Visual Redesign Decision Log

| ID | Decision | Chosen Option | Rejected Alternatives | Rationale |
| --- | --- | --- | --- | --- |
| `VR-01` | 360° hero showcase engine | Lazy-loaded tree-shaken **Three.js + Meshopt `.glb`** with instant SVG poster fallback | `<model-viewer>` (~250 KB gzip monolith); 36–72 frame WebP sequence (2–8 MB+ mobile payload, still needs 3D model) | Smallest runtime cost, continuous lighting/orbit, seamless camera-to-road handoff, graceful SVG fallback |
| `VR-02` | Animation engine | Keep **single GSAP ScrollTrigger** system | Adding Framer Motion / Lenis / second scroll engine | Prevents competing scroll loops & bundle bloat; native scroll preserved |
| `VR-03` | Road geometry | Preserve proven `C1` **`roadGeometry.ts`**, adjust visual gutters/anchor clearance only | Replacing road engine or splitting into disconnected tracks | Already mathematically proven (`8/8` derivative tests) |
| `VR-04` | Project card visuals | **Bespoke inline monochrome SVG technical schematics** (`≤ 2 KB` each) | Stock photos, generic gradients, duplicated placeholder thumbnails | Crisp at all DPRs, zero HTTP requests, reinforces authentic engineering identity |
| `VR-05` | Asset sourcing ethics | Original self-authored or verified CC0/CC-BY `.glb` logged in `ASSET_REGISTER.md` | Ripping trademarked Porsche CAD files | Legal cleanliness & portfolio originality |
| `VR-06` | Progressive delivery | Preserve working Astro 7 site, CI/CD, and tests throughout Stages K–S | Full rewrite / branch reset | Zero regression risk; continuous deployability |
