# 06 — Visual Reference Research & Rationale

> **Design Anchor:** Swiss editorial restraint meets mid-century European endurance-racing precision. Zero neon, zero SaaS clutter, zero generic templates.

---

## 1. Key Reference Domains & URLs

| Domain | Reference Source | What to Adopt | What to Avoid |
| --- | --- | --- | --- |
| **1970s Endurance Silhouette & Proportions** | [Wikipedia — Porsche 917](https://en.wikipedia.org/wiki/Porsche_917) · [Ferrari 330 P4](https://www.ferrari.com/en-EN/auto/330-p4) · [Ford GT40](https://en.wikipedia.org/wiki/Ford_GT40) | Ultra-low cabin, cresting wheel arches, short Kurzheck tail, clean wheel-to-body ratio | Brand logos, trademarked liveries, racing numbers, cartoon squat proportions |
| **3D WebGL Optimization (GLB / Meshopt)** | [meshoptimizer / gltfpack](https://meshoptimizer.org/gltf/) · [glTF Transform](https://gltf-transform.dev/) | `EXT_meshopt_compression` + quantization + Brotli delivery for fast decode & tiny mobile payloads | Uncompressed `15–30 MB` CAD exports, Draco WASM bloat when Meshopt suffices |
| **3D Viewer Trade-offs** | [Google `<model-viewer>`](https://modelviewer.dev/) · [motion3d.dev comparison](https://motion3d.dev/) | Lazy WebGL hydration, studio neutral lighting, soft contact shadow, static poster LCP | Monolithic `250+ KB` gzipped web component blocking initial paint |
| **Monochrome Swiss Grid Editorial** | [Envato — Swiss Design Grid Principles](https://elements.envato.com/learn/swiss-design) · [Swiss Style Minimalism](https://swissthemes.design/) | Asymmetrical 12-col rhythm, `1px` hairline dividers, tabular mono labels, macro-whitespace | Heavy drop shadows, rainbow gradients, glassmorphic blur cards |
| **Scroll Choreography** | [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [MotionPathPlugin Docs](https://gsap.com/docs/v3/Plugins/MotionPathPlugin/) | Single native-scroll bidirectional controller, exact tangent alignment, `matchMedia()` teardown | Competing animation libraries, virtual smooth-scroll hijacking, idle `rAF` loops |
| **Reduced Motion & Accessibility** | [MDN `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) · [MDN Vestibular / Seizure Guidance](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Seizure_disorders) | Immediate calm static poster, zero auto-spin loops, keyboard arrow controls, WCAG AA contrast | Mandatory motion with no opt-out or unreachable canvas controls |

---

## 2. Why This Combination Feels Bespoke

- **Every pixel serves clarity:** Typography carries narrative hierarchy (`Ganesh Bakkera` + concise mono metadata); the **single car** creates unmistakable identity; **project-specific monochrome schematics** prove real engineering depth without stock photo clichés.
- **Honest restraint:** Rather than drowning the page in particle effects or dark neon shaders, treating the car like a museum sculpture on warm archival paper (`#F8F8F6`) sets `portfolio-6606` apart from 99% of developer templates.
