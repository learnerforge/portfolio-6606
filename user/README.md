# Execution Handbook — `portfolio-6606`

> **Purpose:** Master navigation index for the `user/` operational handbook of [`learnerforge/portfolio-6606`](https://github.com/learnerforge/portfolio-6606).  
> **Authoritative Project Status:** **Stage A — Documentation Completion (In Review, Uncommitted)** — Website implementation is **not** approved.

---

## 1. Handbook Contents

| File | Role | When to Read |
| --- | --- | --- |
| [`PROJECT_STATE.md`](PROJECT_STATE.md) | Single authoritative snapshot of completed work, HEAD commit, repo tree, pending decisions, and explicit restrictions | Start of every session and before every phase gate |
| [`ASSET_REGISTER.md`](ASSET_REGISTER.md) | Complete inventory of real reference images, planned SVGs, fonts, icons, formats, provenance, and licensing status | Before touching any visual asset or media file |
| [`DESIGN_AND_MOTION_SPEC.md`](DESIGN_AND_MOTION_SPEC.md) | Unified engineering specification for car proportions, 9-group SVG rig, continuous road, 10 motion states, typography, color, layout, and accessibility | Before authoring SVGs, CSS tokens, or GSAP code |
| [`ROADMAP_AND_PROMPTS.md`](ROADMAP_AND_PROMPTS.md) | Ordered execution prompts (Prompts 01–13) covering every remaining milestone with explicit inputs, outputs, restrictions, and acceptance criteria | Whenever launching the next approved stage |
| [`EXECUTION_AND_ACCEPTANCE.md`](EXECUTION_AND_ACCEPTANCE.md) | Operational QC manual: entry conditions, deliverables, tests, failure conditions, commit rules, approval gates, and rollback procedures | At the start and close of every stage |

---

## 2. How the Two Documentation Trees Work Together

```mermaid
flowchart LR
  subgraph Gov["Governance"]
    A["AGENTS.md (Master Constitution)"]
  end
  subgraph Handbook["user/ (Operational Handbook)"]
    U1["README.md"]
    U2["PROJECT_STATE.md"]
    U3["ASSET_REGISTER.md"]
    U4["DESIGN_AND_MOTION_SPEC.md"]
    U5["ROADMAP_AND_PROMPTS.md"]
    U6["EXECUTION_AND_ACCEPTANCE.md"]
  end
  subgraph Deep["docs/ (Detailed Reference Specs)"]
    D1["PHASE_TRACKER.md (Stages A–I)"]
    D2["developer-profile/*"]
    D3["architecture/* & TECH_STACK.md"]
    D4["design/* & animation/*"]
    D5["research/*"]
  end

  A --> Handbook
  A --> Deep
  U2 <--> D1
  U3 <--> D4
  U4 <--> D3
  U4 <--> D4
  U5 --> D1
  U6 --> A
```

- **`AGENTS.md`** sets non-negotiable engineering, accuracy, Git, and design rules.
- **`user/`** is the concise, actionable operator handbook used to drive phase-by-phase execution.
- **`docs/`** holds deep technical specifications, primary-source research, and [`docs/PHASE_TRACKER.md`](../docs/PHASE_TRACKER.md).

---

## 3. Quick Start for Any New Session

1. Read [`../AGENTS.md`](../AGENTS.md).
2. Read [`PROJECT_STATE.md`](PROJECT_STATE.md) and [`../docs/PHASE_TRACKER.md`](../docs/PHASE_TRACKER.md).
3. Verify `git status -sb` and `git rev-parse HEAD` match the latest approved commit.
4. Pick **only** the next approved prompt from [`ROADMAP_AND_PROMPTS.md`](ROADMAP_AND_PROMPTS.md).
5. Enforce every gate in [`EXECUTION_AND_ACCEPTANCE.md`](EXECUTION_AND_ACCEPTANCE.md) before requesting approval to commit.
