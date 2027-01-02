# Visual Experience Redesign — `portfolio-6606`

> **Stage:** **J — Audit & Research (Complete)**  
> **Repository:** [`learnerforge/portfolio-6606`](https://github.com/learnerforge/portfolio-6606)  
> **Live Baseline:** <https://learnerforge.github.io/portfolio-6606/> (commit `850dc4c0e5af31ec72ec75db8c444dc32126c426`)  
> **Constraint:** Research & specification only — **zero existing components modified in Stage J**.

---

## 1. Programme Objectives

Transform the clean, deployed Astro 7 monochrome portfolio into a **bespoke automotive engineering portfolio** anchored by three core upgrades:

1. **Dedicated Stationary 360° Car Showcase (Hero):** A dedicated hero stage with realistic endurance-racing proportions, perspective, lighting, ground shadow, mouse/touch/keyboard rotation, and **zero overlap** with heading or CTA buttons.
2. **Seamless Hero-to-Road Transition & True Road Driving:** Smooth, continuous transition handing the vehicle off from the hero display onto the continuous `C1` road circuit as scrolling begins — one clear car instance driving visibly along the tangent with synchronized wheel spin and full bidirectional scroll reversal.
3. **Engineering Case-Study Project Cards:** Upgrade text-heavy generic boxes into distinctive, project-specific engineering case studies — each with a bespoke monochrome technical illustration/diagram (`OPP-Track`, `Regain`, `ANIME-MIND`, `URGithub`, `AI Repo Analyzer`, `PathForge AI`, etc.), clear problem/solution structure, highlights, stack, and clean road framing.

---

## 2. Document Index

| Doc | Scope |
| --- | --- |
| [`01-current-state-audit.md`](01-current-state-audit.md) | Honest engineering & visual audit of live `850dc4c` implementation and defects |
| [`02-360-car-research.md`](02-360-car-research.md) | Comparison of `<model-viewer>`, Three.js GLB, 360° image sequence, and lightweight SVG/CSS fallback |
| [`03-hero-experience.md`](03-hero-experience.md) | Stationary 360° hero showcase layout, controls, lighting, ground shadow & transition handoff |
| [`04-road-motion-architecture.md`](04-road-motion-architecture.md) | Single-system GSAP motion architecture for hero-to-road handoff and tangent-locked driving |
| [`05-project-card-redesign.md`](05-project-card-redesign.md) | Case-study card design system & project-specific bespoke visual specifications |
| [`06-visual-reference-research.md`](06-visual-reference-research.md) | Researched automotive, editorial, Swiss-grid & 3D web references with source URLs |
| [`07-performance-accessibility.md`](07-performance-accessibility.md) | Bundle/texture budgets, WebGL fallbacks, reduced-motion & WCAG 2.2 AA rules |
| [`08-implementation-roadmap.md`](08-implementation-roadmap.md) | Stages J–S execution order, dependencies, and prerequisite gates |
| [`09-acceptance-tests.md`](09-acceptance-tests.md) | Playwright 5-viewport screenshot matrix, functional tests & exit criteria |
| [`10-agent-prompts.md`](10-agent-prompts.md) | Self-contained execution & review prompts for Stages K–S |
| [`11-decision-log.md`](11-decision-log.md) | Key architectural decisions, alternatives weighed & rationales |
| [`12-phase-tracker.md`](12-phase-tracker.md) | Live status tracker for Stages J–S |
