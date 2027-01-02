# 12 — Visual Redesign Phase Tracker (Stages J–S)

> **Baseline Commit:** `850dc4c0e5af31ec72ec75db8c444dc32126c426`  
> **Live Baseline:** <https://learnerforge.github.io/portfolio-6606/>

| Stage | Name | Status | Prerequisites | Notes |
| --- | --- | --- | --- | --- |
| **J** | Audit & research | **COMPLETE** (uncommitted) | `850dc4c` live | All 13 docs created under `user/visual-redesign/`; zero existing code modified |
| **K** | Car asset research & preparation | **COMPLETE** (uncommitted) | Stage J | Real GLB exported at `public/models/master-car.glb` (`578,008 B` raw / `82,907 B` Brotli-11, `12,574` verts, `21,652` tris, `9` PBR materials, `12` nodes, 10/10 views inspected, `0` console errors); Blender unavailable locally so authored via pure-Python + NumPy exporter (`build_master_car_glb.py`) |
| **L** | Hero display & 360° interaction | `NOT STARTED` | Stage K | Dedicated `HeroShowcase.astro` + lazy Three.js + SVG poster |
| **M** | Hero-to-road transition | `NOT STARTED` | Stage L | Seamless `0% → 8%` orbit-to-side handoff |
| **N** | Actual car-on-road motion | `NOT STARTED` | Stage M | Clear gutters & parking bays eliminating `DEF-02` |
| **O** | Project card redesign | `NOT STARTED` | Stage J approval | Case-study anatomy + bespoke inline SVG schematics |
| **P** | Full-page visual integration | `NOT STARTED` | Stages N + O | Harmonized rhythm across all 5 viewports |
| **Q** | Responsive & performance opt | `NOT STARTED` | Stage P | Measured lazy WebGL, `.glb`, LCP/CLS budgets |
| **R** | Accessibility & regression QA | `NOT STARTED` | Stage Q | `TC-01`–`TC-13` Playwright + axe-core |
| **S** | Production verification | `NOT STARTED` | Stage R | Green CI + live `/portfolio-6606/` check |
