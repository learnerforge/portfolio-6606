# Execution & Acceptance Manual — `portfolio-6606`

> **Purpose:** Operational quality-control manual governing entry conditions, deliverables, tests, failure conditions, commit standards, approval gates, and rollback procedures across Stages A–I.  
> **Authority:** Subordinates to [`AGENTS.md`](../AGENTS.md).

---

## 1. Phase Lifecycle & Approval Gate Flow

```mermaid
flowchart LR
  E["1. Entry Check"] --> I["2. Implement Approved Scope"]
  I --> V["3. Run Required Tests & QC"]
  V --> R["4. Present Phase Report"]
  R --> G{"5. Explicit Owner Approval?"}
  G -->|Yes| C["6. Stage, Commit (type(scope): desc), Push"]
  C --> Ver["7. Verify SHA, Remote & CI"]
  Ver --> U["8. Update PROJECT_STATE & PHASE_TRACKER"]
  G -->|Changes Requested| I
```

**Hard Rule:** Never commit, push, or start the next stage until step **5** receives explicit owner approval (except where the owner explicitly authorizes executing a milestone end-to-end).

---

## 2. Stage Entry Conditions, Tests & Failure Conditions

| Stage | Entry Condition | Required Verification | Immediate Failure Condition |
| --- | --- | --- | --- |
| **A — Docs** | Repo verified & clean | File check, relative link check (`0` broken), secret scan (`0` hits), contradiction audit | Broken links, conflicting statuses, fabricated claims, unapproved code |
| **B — Visual Assets** | Stage A approved | 7/7 hard gates on reference image, pixel baseline measurement, gitignore check | 3/4 view, offset wheel axis, text/logo/driver, raster tracked in Git |
| **C — Master SVG** | Stage B approved + `PD-01` | 9-group ID check, equal circular wheel check, `≤ 8 KB` raw, visual zoom test (`80px` & `180px`) | Blind auto-trace, wobbly wheel pivot, baked road/driver/fills |
| **D — Road System** | Stage C approved | Unit tests on `roadGeometry.ts` (single `M`, monotonic Y, finite bounds) | Disconnected paths, non-monotonic Y, NaN coords, horizontal overflow |
| **E — Astro Foundation** | Stage D approved + `PD-02`, `PD-03`, `PD-09`, `PD-11` | `astro check`, `tsc --noEmit`, `astro build`, contrast check (`≥ 4.5:1`) | React added without need, build errors suppressed, history rewritten |
| **F — Content & Sections** | Stage E approved + `PD-04`–`PD-08` | Schema provenance test, landmark/heading check, JS-disabled readability check | Any `UNKNOWN` claim, fabricated metrics, missing upstream fork credit |
| **G — GSAP Motion** | Stage F approved | Forward/reverse scroll test, all 10 states check, `prefers-reduced-motion`, license check | Native scroll hijacked, idle `rAF` loop, broken reverse scroll |
| **H — Responsive & A11y QA** | Stage G approved | Playwright 5-viewport matrix, `@axe-core/playwright`, link checker, console errors | Overflow on any viewport, text behind SVG, critical/serious axe bug |
| **I — Perf, CI & Deploy** | Stage H approved + `PD-10` | Lighthouse audit, bundle transfer report, live CI workflow, live HTTP 200 check | Unmeasured perf claims, failing CI, broken deployed links |

---

## 3. Commit & Review Standards

- **Format:** `type(scope): description` (e.g., `docs(handbook): complete Stage A specs`, `feat(assets): add master vintage car SVG`).
- **Scope discipline:** Stage **only** files belonging to the approved stage (`git diff --cached --name-status` reviewed before commit).
- **Forbidden:** Force push (`git push --force`), rewriting pushed history (`rebase`/`amend` on shared commits), pull requests, committing `.env`/secrets/`reference-media/`/`.mp4`.
- **Verification after push:** Verify `git ls-remote origin refs/heads/main`, inspect commit via `gh api`, confirm `git status -sb` clean, and inspect CI status if workflows exist.

---

## 4. Target Quality & Performance Budgets (To Measure in Stages H–I)

| Metric | Target | Measurement Tool |
| --- | --- | --- |
| Master Car inline SVG | `≤ 8 KB` raw / `≤ 3 KB` gzipped | File size / `gzip` |
| Initial JS payload (excl. unused) | Minimal (GSAP + small motion module only; zero React runtime) | Build output (`dist/`) |
| Lighthouse Performance | `≥ 90` desktop / `≥ 85` mobile *(target, not yet measured)* | Lighthouse CLI |
| CLS (Cumulative Layout Shift) | `≤ 0.05` | Lighthouse / Playwright |
| Accessibility | `0` critical or serious violations | `@axe-core/playwright` |
| Horizontal Overflow | `scrollWidth <= clientWidth` across all 5 viewports | Playwright |
| Console / Page Errors | `0` | Playwright |

---

## 5. Rollback & Recovery Rules

1. **Before committing (uncommitted errors):** Inspect `git diff`, revert only broken files via `git restore <path>` (never discard unrelated user edits).
2. **After committing & pushing (regressions on `main`):** Use a clean forward **`git revert <sha>`** commit — **never** `git reset --hard` + force-push on `origin/main`.
3. **Broken CI / deploy:** Fix forward cleanly or revert the offending stage commit; keep the last known-good static deployment active.
4. **Asset regression:** Restore the previous verified SVG component; keep immutable `reference-media/master-car-ref-01.jpg` untouched as the geometric ground truth.
