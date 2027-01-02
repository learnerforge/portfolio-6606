# portfolio-6606

Premium developer portfolio for **Ganesh Bakkera** (`learnerforge`): classic vintage endurance racing automobile + minimal monochrome continuous line-art + one transforming racing road spanning opening scene to contact finish.

> **Authoritative Status:** **Stages A–I COMPLETE** — Full portfolio built, verified (`astro check`, `tsc`, `14/14` unit, `9/9` Playwright + axe-core), configured for GitHub Pages (`https://learnerforge.github.io/portfolio-6606/`), and automated via GitHub Actions CI/CD.  
> **Prior HEAD:** `1cecc59` (`test(qa): add Playwright responsive and accessibility suite`)

## Live URL

- **Production:** <https://learnerforge.github.io/portfolio-6606/>

## Local Development

```bash
npm install
npm run dev        # local dev server
npm run check      # astro check + tsc --noEmit
npm run typecheck  # tsc --noEmit
npm run test:unit  # node:test road geometry suite
npm run build      # static production build into dist/
npm run preview    # preview dist/ locally
```

## Start Here — Operational Handbook (`user/`)

| File | Purpose |
| --- | --- |
| [`user/README.md`](user/README.md) | Master navigation guide for the `user/` operational handbook |
| [`user/PROJECT_STATE.md`](user/PROJECT_STATE.md) | Current verified status, commit history, repo tree, pending decisions (`PD-01`–`PD-12`), active restrictions |
| [`user/ASSET_REGISTER.md`](user/ASSET_REGISTER.md) | Verified asset inventory (reference-only vs planned production assets) |
| [`user/DESIGN_AND_MOTION_SPEC.md`](user/DESIGN_AND_MOTION_SPEC.md) | Unified car proportions, 9-group SVG rig, continuous road & 10-state motion contract |
| [`user/ROADMAP_AND_PROMPTS.md`](user/ROADMAP_AND_PROMPTS.md) | Ordered execution prompts (01–13) mapped to Stages A–I |
| [`user/EXECUTION_AND_ACCEPTANCE.md`](user/EXECUTION_AND_ACCEPTANCE.md) | Entry conditions, tests, failure gates, commit standards & rollback manual |
| [`docs/developer-profile/CAREER_AND_ACTIVITY_TIMELINE.md`](docs/developer-profile/CAREER_AND_ACTIVITY_TIMELINE.md) | Verified career, program and event timeline with publication boundaries |
| [`docs/PORTFOLIO_FRONTEND_BACKEND_AUDIT.md`](docs/PORTFOLIO_FRONTEND_BACKEND_AUDIT.md) | Current architecture review and prioritized frontend/backend improvement roadmap |

## Detailed Specifications (`docs/`)

| Area | Document |
| --- | --- |
| **Governance** | [`AGENTS.md`](AGENTS.md) — Master project constitution, engineering & workflow rules |
| **Project Brief** | [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md) — Concept, scope, exclusions & success criteria |
| **Phase Tracker** | [`docs/PHASE_TRACKER.md`](docs/PHASE_TRACKER.md) — Authoritative **Stages A–I** tracker |
| **Tech Stack** | [`docs/TECH_STACK.md`](docs/TECH_STACK.md) — Evaluation of all 11 technologies |
| **Developer Profile** | [`docs/developer-profile/PROFILE.md`](docs/developer-profile/PROFILE.md) · [`PROJECT_INVENTORY.md`](docs/developer-profile/PROJECT_INVENTORY.md) · [`TECHNICAL_EVIDENCE.md`](docs/developer-profile/TECHNICAL_EVIDENCE.md) |
| **Research** | [`docs/research/STARTER_AUDIT.md`](docs/research/STARTER_AUDIT.md) · [`VISUAL_REFERENCE_RESEARCH.md`](docs/research/VISUAL_REFERENCE_RESEARCH.md) |
| **Architecture** | [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) · [`ASSET_PIPELINE.md`](docs/architecture/ASSET_PIPELINE.md) · [`ANIMATION_ENGINE.md`](docs/architecture/ANIMATION_ENGINE.md) · [`ROAD_SYSTEM.md`](docs/architecture/ROAD_SYSTEM.md) |
| **Visual Design** | [`docs/design/VISUAL_IDENTITY.md`](docs/design/VISUAL_IDENTITY.md) · [`DESIGN_SYSTEM.md`](docs/design/DESIGN_SYSTEM.md) · [`MASTER_CAR_SPECIFICATION.md`](docs/design/MASTER_CAR_SPECIFICATION.md) · [`CAR_CONCEPT_DIRECTIONS.md`](docs/design/CAR_CONCEPT_DIRECTIONS.md) · [`MASTER_CAR_GENERATION_PROMPT.md`](docs/design/MASTER_CAR_GENERATION_PROMPT.md) · [`CAR_REFERENCE_EVALUATION.md`](docs/design/CAR_REFERENCE_EVALUATION.md) |
| **Animation** | [`docs/animation/STORYBOARD.md`](docs/animation/STORYBOARD.md) · [`MOTION_SPECIFICATIONS.md`](docs/animation/MOTION_SPECIFICATIONS.md) |

## Repository Notice

- Legacy `stale-spectrum/` starter directory removed cleanly in Stage E (`git rm -r stale-spectrum/`).
- Local `reference-media/master-car-ref-01.jpg` is gitignored and **not** tracked on GitHub (never bundled into `dist/`).

## Links

- Repository: <https://github.com/learnerforge/portfolio-6606>
- Profile: <https://github.com/learnerforge>
