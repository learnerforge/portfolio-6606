# Project Brief — portfolio-6606

## 1. Overview

**portfolio-6606** is a developer portfolio for **Ganesh Bakkera** (`learnerforge`), a B.Tech CSE (AI & ML) student at MGIT, Hyderabad, India. The site presents verified engineering work across AI/ML pipelines, developer tooling, data engineering, full-stack web applications, and native C++ systems.

The repository (`https://github.com/learnerforge/portfolio-6606`) is governed by [`AGENTS.md`](../AGENTS.md). Every published statement must trace back to verified public evidence documented in [`USER_PROFILE.md`](USER_PROFILE.md).

## 2. Central Visual Concept

- **Subject:** Classic vintage endurance racing automobile (inspired by mid-century long-distance racing silhouettes — long bonnet, low sweeping fenders, spoked/classic wheels, open or teardrop cockpit profile). No personal photograph or headshot.
- **Illustration Style:** Minimal monochrome continuous outline line-art.
- **Visual Identity:**
  - Primary ground: clean white (`#FFFFFF` / soft paper off-white only if approved in `DESIGN_SYSTEM.md`) or deep matte black (`#0A0A0A`) — polarity to be finalized in Phase 01 design system.
  - Ink & structure: black, white, and neutral greys.
  - Accent colour: none by default; at most one restrained accent (e.g., racing signal red for brake/ignition indicator or muted graphite) only if functionally justified and approved.
- **Explicit Exclusions:**
  - Cartoon illustrations, mascots, or clip-art.
  - Excessive neon, glow effects, or decorative gradients.
  - Drop shadows for spectacle.
  - Stock photography or personal headshots.
  - Random decorative objects unrelated to the car, road, or engineering content.
  - Generic SaaS/portfolio template layouts.

## 3. Master Consistency Rules

1. **One Master Car:** A single canonical vector definition (proportions, wheelbase, roofline, wheel diameter, stroke weight) reused across every scene and state transition.
2. **One Continuous Road:** A single unified path architecture that spans from the opening hero scene to the final contact finish line. No disconnected decorative tracks.
3. **Readability First:** Content typography, project evidence, and navigation always outrank visual spectacle. Text must never be obscured by animated artwork.
4. **Honesty in Data:** Only `VERIFIED` claims from [`USER_PROFILE.md`](USER_PROFILE.md) are published. `USER CONFIRMATION REQUIRED` items are held for explicit sign-off; `UNKNOWN` items are excluded.

## 4. Visual Blueprint — Continuous Transforming Road

The road acts as both visual spine and layout structure. As the visitor scrolls downward (and cleanly in reverse when scrolling upward), the road geometry morphs/transitions into functional section containers while guiding the master racing car along its centerline:

- **Straightaway:** High-clarity linear corridor for narrative intros and section transitions.
- **Sweeping Curves / Chicanes:** Rhythm dividers guiding the eye between content columns and alternating left/right project cards.
- **Widened Straight / Pit Lane:** Expands into a structured grid or horizontal bay for project showcases, technical specs, and toolsets.
- **Hairpin / Switchback:** Signals shifts in focus (e.g., from independent systems engineering to collaborative forks/open-source or academic foundation).
- **Checkered Finish / Parc Fermé:** Straightens and decelerates the car into a clean stop at the contact section and footer.

On narrow viewports (mobile portrait/landscape), the road simplifies to a sleek vertical spine along one margin or subtle centerline, preserving continuity without compressing text columns or causing horizontal overflow.

## 5. Complete Portfolio Journey (Proposed Storyboard Outline)

*Note: Final pixel coordinates, SVG path data, durations, and easing curves belong to Phase 02+ (`DESIGN_SYSTEM.md`, `ANIMATION_SYSTEM.md`, `STORYBOARD.md`). No final car SVG assets are generated in Phase 00.*

| Stage | Section | Purpose & Verified Content Anchor | Road Transformation | Car State | Scroll & Reverse Behavior |
| --- | --- | --- | --- | --- | --- |
| 0 | Pre-entry / Ignition | Instant static render of car outline + headline; zero layout shift | Starting grid line | `idle` → `engine ignition` | Plays once softly on load; static settled state for reduced motion |
| 1 | Hero / Starting Grid | Identity (`Ganesh Bakkera` / `learnerforge`), concise focus statement (AI/ML, software & data systems, practical engineering), primary CTAs (`View Work`, `GitHub`, `Contact`) | Horizontal starting line widens into the main straight | `acceleration` on scroll start | Reversible scrub back to starting grid |
| 2 | Engineering Philosophy / About | Core verified principles from `learnerforge` profile README (useful over flashy, reliable by design, evidence over assumptions) + CSE (AI & ML) background at MGIT | Smooth sweeping curve guiding left-to-right reading cadence | `cruising` / `turning` | Smooth scrub forward/backward |
| 3 | Featured Engineering Work (Selected Builds) | Showcase of strongest verified original projects: **URGithub (`push-to-github`)**, **ANIME-MIND (`Anime-AI`)**, **OPP-Track**, **PathForge AI (`Roadmaps-generator`)**, **AI GitHub Repository Analyzer** | Straight widens into structured "sector" bays framing each project card | `braking` into sector → `cornering` → `gear shifting` between bays | Scrubbed entry; cards stay legible and clickable at all positions |
| 4 | Systems, Tools & Lab Builds | Compact grid for focused technical builds: **Remote Mouse**, **Responsive 2D Character** (C++17/Win32), **CampX Replica (`CAMPUS_WEBSITE`)**, **MS Office JS**, **NexaSite**, **GATE DA 2027** | Chicane / split lane branching into compact track markers | `drifting` (subtle controlled slip) or crisp `cornering` on wide screens; simplified straight glide on mobile | Reversible; reduced-motion renders static lane layout |
| 5 | Collaborative & Forked Repositories | Transparently separated collaborative work with verified contributor counts (`SkillGapAI_Project`, `resume-screening-ml`, `smart-mobility-insights`, `research-regain-windows`) | Parallel pit-lane merge showing contribution lines | `pit stop` (brief visual pause/inspection marker) | Honest attribution; never presented as solo builds |
| 6 | Technical Stack & Foundations | Evidence-backed capabilities grouped by domain (Python / AI-ML / ONNX, TypeScript / React / Vite / Astro, FastAPI / Django / Flask / Express, C++17 / Win32, Testing / CI / Security) | Straight telemetry/marker lane running beneath capability rows | Steady `cruising` / `acceleration` toward finish | Static readable layout; subtle progress indicator |
| 7 | Contact / Finish Line | Clear contact channels (pending user confirmation on email/links), availability (`AI/ML internships`, `Research collaboration`, `Hackathons`, `Open source` — confirm current status), clean footer & repo provenance link | Road straightens and terminates at minimal checkered finish line | `final lap` → `braking` → `idle` parked beside contact links | Parks cleanly at bottom; scrolls cleanly back up |

## 6. Success Criteria

1. Every claim in the published site traces to a `VERIFIED` entry in [`USER_PROFILE.md`](USER_PROFILE.md).
2. One recognizable master vintage racing car travels along one continuous transforming road.
3. Scroll animations work cleanly in both directions without hijacking native scroll.
4. `prefers-reduced-motion` provides a complete, calm, static-first experience.
5. Full readability and zero horizontal overflow across desktop, laptop, tablet, mobile portrait, and mobile landscape.
6. Fast static rendering, small JS payload, strict TypeScript, passing build/lint/accessibility/link checks, and measured performance metrics.

## 7. Non-Goals (Phase 00)

- No website code or UI components yet.
- No final racing car SVG or reference video conversion yet.
- No backend, CMS, analytics tracker, or database.
- No fabricated metrics, awards, employment history, or testimonials.
- No premature commits prior to user review.
