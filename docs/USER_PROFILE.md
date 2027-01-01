# User Profile & GitHub Research Inventory — learnerforge

> **Research Date:** 2027-01-01  
> **Primary Source:** GitHub REST/GraphQL API via `gh` CLI (public endpoints), profile README, repository READMEs, directory listings, core module trees, and contributor lists.  
> **Rule:** Every factual statement is classified per [`AGENTS.md`](../AGENTS.md) §4:
> - `VERIFIED` — Directly supported by public GitHub API metadata, README, or source tree.
> - `USER CONFIRMATION REQUIRED` — Publicly visible or plausible, but needs owner sign-off before publishing.
> - `UNKNOWN` — Not verified; **must not be published**.

---

## 1. Owner Profile Summary

| Field | Value | Classification | Evidence |
| --- | --- | --- | --- |
| GitHub Handle | `learnerforge` | `VERIFIED` | `https://api.github.com/users/learnerforge` |
| Full Name | Ganesh Bakkera | `VERIFIED` | GitHub profile `name`; `learnerforge/learnerforge` README |
| Education / Role | B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at MGIT, Hyderabad | `VERIFIED` | GitHub profile `bio` |
| Location | Hyderabad, India | `VERIFIED` | GitHub profile `location` (`India`) and `bio` (`Hyderabad`) |
| GitHub Account Created | 2025-07-13 | `VERIFIED` | GitHub API `created_at` |
| Public Repositories | 19 (13 non-fork including `portfolio-6606`; 6 forks) | `VERIFIED` | GitHub API `public_repos` & `gh repo list` |
| Followers / Following | 6 followers / 12 following | `VERIFIED` | GitHub API (snapshot 2027-01-01) |
| GitHub Profile URL | https://github.com/learnerforge | `VERIFIED` | GitHub API `html_url` |
| Existing Profile Showcase | https://learnerforge.github.io/learnerforge/ | `VERIFIED` | Linked in `learnerforge/learnerforge` README |
| LinkedIn | https://www.linkedin.com/in/ganesh-bakkera-898a0331b | `VERIFIED` | Linked in `learnerforge/learnerforge` README |
| Public Email | `bakkeraganesh@gmail.com` | `USER CONFIRMATION REQUIRED` | Listed publicly on GitHub profile & README; confirm whether to publish on portfolio-6606 |
| Institutional Email (`company` field) | `bganesh_csm246606@mgit.ac.in` | `USER CONFIRMATION REQUIRED` | Listed in GitHub profile `company` field; **do not publish** without explicit owner consent |
| Stated Availability ("Open to") | AI/ML internships, research collaboration, hackathons, open source | `USER CONFIRMATION REQUIRED` | Listed in `learnerforge/learnerforge` README; confirm current status before publishing |
| Engineering Principles | "Useful over flashy", "Reliable by design", "Evidence over assumptions" | `VERIFIED` | `learnerforge/learnerforge` README |
| Graduation Year / Current Semester | — | `UNKNOWN` | Not explicitly stated; do not infer from email/roll number |
| Employment / Work Experience | — | `UNKNOWN` | Not found in public profile |
| Awards / Certifications / Publications | — | `UNKNOWN` | Not found in public profile |
| GPA / Academic Scores | — | `UNKNOWN` | Not found in public profile |

---

## 2. Original (Non-Fork) Public Repositories (12 + `portfolio-6606`)

### 2.1 `push-to-github` (URGithub) — **Flagship Candidate**
- **Repository URL:** https://github.com/learnerforge/push-to-github
- **Default Branch / License / Stats:** `main` · MIT · 10 stars · 0 forks · 96 contributions (`learnerforge`) · last pushed 2026-12-18
- **Purpose:** Local, security-first Git repository manager that discovers, scans, synchronizes, pushes validated commit SHAs, and produces an HTML activity report with zero third-party Python runtime dependencies.
- **Technology:** Python (3.11–3.15 per badge), HTML, CSS, Batchfile; GitHub Actions (tests, CodeQL, secret scan).
- **Actual Implemented Functionality:** Repository discovery & `gh repo list` reconciliation, bounded polling/watching, pattern-based secret scanning and fail-closed outgoing binary history checks, credentialed-URL stripping, fast-forward-only sync, exact-SHA push + remote verification, journaling, HTML report generation, scheduler/tray/GUI/wizard modules. Note: README explicitly notes interactive GUI has not completed visual/runtime testing and dirty-worktree auto-commit/shutdown push are intentionally disabled.
- **Relevant Source Files:** `urgithub.py`, `urgithub_core/` (`cli.py`, `config.py`, `discovery.py`, `envcheck.py`, `gitops.py`, `gui.py`, `journal.py`, `lock.py`, `logs.py`, `paths.py`, `prompt.py`, `registry.py`, `report.py`, `runner.py`, `scan.py`, `scheduler.py`, `sync.py`, `tray.py`, `watch.py`, `wizard.py`), `tests/`, `.github/workflows/`.
- **Evidence:** Repository README, root listing, `urgithub_core/` listing, recent commit messages (e.g., fail-closed binary history scanning, credentialed URL safeguards), contributor count.
- **Portfolio Presentation:** Lead **Featured Project** card highlighting systems discipline, security-first automation, and honest documentation of boundaries.

### 2.2 `Anime-AI` (ANIME-MIND) — **Flagship Candidate**
- **Repository URL:** https://github.com/learnerforge/Anime-AI
- **Default Branch / License / Stats:** `main` · Apache-2.0 · 0 stars · 3 forks · 14 contributions (`learnerforge`) · last pushed 2027-01-01
- **Purpose:** Local, emotion-first 2.5D layered anime animation production engine designed around a 6 GB laptop GPU budget, accompanied by a 25-document architectural specification.
- **Technology:** Python, ONNX Runtime (6 pre-trained models on disk, 5 active in pipeline per README), NumPy (ridge + logistic regression visual quality critic), FFmpeg.
- **Actual Implemented Functionality:** End-to-end single-command pipeline (`engine/run_all.py`) covering keyframe generation (`keys.py`), upscaling, depth estimation, ISNet matte, SegFormer semantic plates, 2.5D parallax camera, atmosphere, QC gate (identity, flicker, exposed fill), FFmpeg encode, plus documented `selftest.py` and `testcases.py` suites. (Verify exact runtime test counts before quoting numbers publicly.)
- **Relevant Source Files:** `engine/run_all.py`, `engine/scene.py`, `engine/demo_still.py`, `engine/anime_mind/` (`atmosphere.py`, `camera.py`, `clip_bpe.py`, `identity.py`, `image_ops.py`, `interp.py`, `layers.py`, `learned.py`, `matte.py`, `onnx_depth.py`, `parallax.py`, `plates.py`, `qc.py`, `render.py`, `scene.py`, `sd15.py`, `semantic.py`, `shot.py`, `upscale.py`), `engine/tools/`, `bench/`, `project/` (25-doc spec), `DATA.md`.
- **Evidence:** README, `engine/` and `engine/anime_mind/` listings, commit history (`f129360`, `da30df4`, `0e2b8ab`, `57a4472`).
- **Portfolio Presentation:** Lead **Featured Project** card showcasing applied computer vision, ONNX inference under hardware constraints, and rigorous engineering documentation. Avoid quoting unverified render timing/test pass counts without re-checking or owner confirmation.

### 2.3 `OPP-Track` — **Flagship Candidate**
- **Repository URL:** https://github.com/learnerforge/OPP-Track
- **Live URL (configured in repo):** https://opp-track.vercel.app
- **Default Branch / License / Stats:** `master` · MIT (per README; no GitHub license file detected by API) · 1 star · 0 forks · 693 contributions (`learnerforge`) · last pushed 2027-01-01
- **Purpose:** Student-first opportunity discovery catalogue covering 9 types (hackathons, competitions, events, internships, jobs, scholarships, fellowships, courses, certifications) with a data-quality-first pipeline.
- **Technology:** Python (scrapers, validation, audits), TypeScript, React 18.3, Vite 6, Tailwind CSS v4, Radix UI, Vercel serverless functions (`api/`), Vercel Blob, preparatory PostgreSQL/PLpgSQL migrations.
- **Actual Implemented Functionality:** Multi-source Python scrapers, canonical JSON dataset pipeline, validation/audit/integrity checks, React/Vite frontend (`app/`), Vercel serverless API (`api/`), Node regression test suite and Python tests. README transparently documents that the committed public snapshot is stale (2,887 vs 3,869 audited records), admin writes are disabled pending auth, and PostgreSQL migrations are preparatory.
- **Relevant Source Files:** `package.json`, `app/`, `api/`, `scripts/scrapers/`, `data/`, `public/data/`, `db/`, `tests/`, `docs/engineering/`.
- **Evidence:** README, `package.json`, root directory listing, GitHub API metadata, 693 owner commits.
- **Portfolio Presentation:** **Featured Project** card highlighting full-stack TypeScript + Python data engineering discipline and honest reliability-gate reporting (do not present stale counts as live data).

### 2.4 `AI-GitHub-Repository-Analyzer` — **Featured Candidate**
- **Repository URL:** https://github.com/learnerforge/AI-GitHub-Repository-Analyzer
- **Default Branch / License / Stats:** `master` · MIT · 0 stars · 0 forks · 47 contributions (`learnerforge`) · last pushed 2026-08-30
- **Purpose:** Analyze any GitHub repository across 9 deterministic dimensions (overall, code quality, documentation, maintainability, community health, security, architecture, git intelligence, dependency health) without requiring external AI keys.
- **Technology:** Python 3.11+, FastAPI, Pydantic, vanilla HTML/CSS/JS SPA, Docker / docker-compose, optional Gemini / Groq / OpenAI providers, GitHub Actions CI.
- **Actual Implemented Functionality:** FastAPI REST API + JWT auth routes, GitHub API client with caching/retry, rule-based engines for architecture, security, dependency, and git intelligence, local TextRank/heuristic AI provider, README analyzer, Q-learning/training worker scripts, single-page frontend.
- **Relevant Source Files:** `backend/main.py`, `backend/services/`, `backend/engines/` (`architecture.py`, `dependency.py`, `git_intelligence.py`, `security.py`), `backend/models/`, `frontend/index.html`, `workers/`, `tests/`, `docker-compose.yml`.
- **Evidence:** README, root and `backend/engines/` listings, commit history (`11367fa`, `4ef736f`), contributor count.
- **Portfolio Presentation:** **Featured Project** card emphasizing modular analysis engines, API design, and zero-config local execution. (Do not claim "under 30 seconds" as a verified benchmark without measured timing evidence.)

### 2.5 `Roadmaps-generator` (PathForge AI) — **Featured Candidate**
- **Repository URL:** https://github.com/learnerforge/Roadmaps-generator
- **Default Branch / License / Stats:** `master` · no license detected · 0 stars · 0 forks · 28 contributions (`learnerforge`) · last pushed 2026-08-01
- **Purpose:** Career roadmap platform importing roadmap.sh tech paths as interactive node graphs enriched with AI explanations, quizzes, project ideas, and study plans.
- **Technology:** Python 3.11, FastAPI 0.115, SQLAlchemy 2.0 async, PostgreSQL 16 (asyncpg), Alembic, React 18, Vite 6, Tailwind CSS 3.4, Zustand 4, React Flow, JWT + bcrypt, Docker Compose, Gemini / OpenAI fallback.
- **Actual Implemented Functionality:** Full-stack backend + frontend with roadmap seeding scripts (`seed_data.py`, `fetch_content.py`, `analyze_connectivity.py`), Alembic migrations, cached AI explanations, auth, progress tracking, interactive node graph UI.
- **Relevant Source Files:** `backend/app/`, `backend/alembic/`, `backend/seed_data.py`, `backend/fetch_content.py`, `backend/analyze_connectivity.py`, `frontend/`, `docker-compose.yml`, `docs/`.
- **Evidence:** README, root and `backend/` listings, commit history (`cc843b4` CodeQL setup).
- **Portfolio Presentation:** **Featured Project** card demonstrating full-stack async FastAPI + PostgreSQL + React Flow graph architecture.

### 2.6 `Remote_Mouse` — **Lab Build / Secondary Showcase**
- **Repository URL:** https://github.com/learnerforge/Remote_Mouse
- **Default Branch / License / Stats:** `main` · MIT · 1 star · 0 forks · 37 contributions (`learnerforge`) · last pushed 2026-08-22
- **Purpose:** Zero-install browser-based phone-to-laptop wireless touchpad and media remote over local network or optional Cloudflare tunnel.
- **Technology:** Python 3.10+, Flask, Socket.IO, pyautogui, HTML/CSS/JS, PowerShell/Shell, ruff, GitHub Actions CI.
- **Actual Implemented Functionality:** Touchpad with sensitivity control (0.2x–3.0x), two-finger scroll, click bar with drag mode, media controls, 3-step `/setup` wizard, pairing-code authentication, rate limiting, CORS validation, key-combo blocklist, PII-redacted logging, SMTP tunnel URL delivery, REPL control panel.
- **Relevant Source Files:** `src/cli.py`, `src/server.py`, `src/email_service.py`, `frontend/`, `docs/`, `wiki/`, `tests/`, `ruff.toml`.
- **Evidence:** README, root and `src/` listings, CI commit `2ec38a7`, contributor count.
- **Portfolio Presentation:** **Lab Build** card demonstrating real-time WebSocket networking, practical UX, and security hygiene.

### 2.7 `Responsive-2D-character` — **Lab Build / Secondary Showcase**
- **Repository URL:** https://github.com/learnerforge/Responsive-2D-character
- **Default Branch / License / Stats:** `main` · MIT · 0 stars · 0 forks · 2 contributions (`learnerforge`) · last pushed 2026-08-16
- **Purpose:** Lightweight C++17 / Win32 / GDI+ Windows taskbar pet with cursor tracking, spring physics, idle animations, and click reaction.
- **Technology:** C++17, Win32 API, GDI+, CMake, PowerShell, CTest.
- **Actual Implemented Functionality:** Always-on-top layered click-through window, per-monitor v2 DPI awareness, spring-animated eye/head tracking, blinking/saccades/breathing idle states, click-hop interaction, right-click menu with autostart registry option, CTest unit tests (`test_animator`, `test_controller`, `test_math`). (Re-measure working-set size before quoting the README's 5 MB target as an achieved metric.)
- **Relevant Source Files:** `src/main.cpp`, `src/App.h/.cpp`, `src/config.h`, `src/character/` (`Animator`, `Character`, `Controller`, `Renderer`, `States.h`), `src/desktop/`, `src/ui/`, `src/util/`, `tests/`, `scripts/`, `docs/`.
- **Evidence:** README, root and `src/character/` listings, contributor count.
- **Portfolio Presentation:** **Lab Build** card highlighting low-level C++ systems work, animation math, and state machines — thematically resonant with portfolio-6606's own motion engineering.

### 2.8 `My-Github-GATE-2027` — **Knowledge / Academic Repository**
- **Repository URL:** https://github.com/learnerforge/My-Github-GATE-2027
- **Default Branch / License / Stats:** `main` · no license detected · 0 stars · 0 forks · 91 contributions (`learnerforge`) · last pushed 2027-01-01
- **Purpose:** Structured preparation repository for GATE Data Science & Artificial Intelligence (DA) 2027 with syllabus notes, PYQ references, worked solutions, Mermaid diagrams, and interactive self-checks.
- **Technology:** Markdown, HTML, Python (validation scripts), Mermaid, GitHub Actions.
- **Actual Implemented Functionality:** Organized study structure (`syllabus-and-status/`, `notes/`, `questions/`, `solutions/`, `diagrams/`, `interactive/`, `data/`, `scripts/`, `.github/workflows/`) with strict non-fabrication policy for PYQs and answer keys.
- **Relevant Source Files:** `README.md`, `CONTRIBUTING.md`, `QUALITY-CHECKLIST.md`, `syllabus-and-status/`, `notes/`, `scripts/`.
- **Evidence:** README, root listing, commit history (`86e2ed4`, `4629f09`), 91 contributions.
- **Portfolio Presentation:** Compact card or footnote under **Foundations / Learning** demonstrating active mathematical, statistics, and ML study discipline.

### 2.9 `CAMPUS_WEBSITE` (CampX Replica) — **Lab Build**
- **Repository URL:** https://github.com/learnerforge/CAMPUS_WEBSITE
- **Default Branch / License / Stats:** `main` · MIT · 0 stars · 0 forks · 6 contributions (`learnerforge`) · last pushed 2026-10-22
- **Purpose:** Front-end replica of the MGIT CampX portal with role-aware dashboards, student/faculty portals, mock REST layer, and automated visual/layout audits.
- **Technology:** Vite 8, React 18, React Router 7, CSS custom properties, jsdom, Playwright audit scripts.
- **Actual Implemented Functionality:** Multi-role mock auth (`admin`, `faculty`, `student`, `finance`), 30+ routes across academics/finance/operations/enrollment/people, design-token extraction and layout/overflow/contrast audit scripts.
- **Relevant Source Files:** `src/App.jsx`, `src/context/`, `src/components/`, `src/pages/`, `src/styles/theme.css`, `scripts/`, `reference/`.
- **Evidence:** README, root listing, commit history.
- **Portfolio Presentation:** Compact **Lab Build** entry highlighting front-end engineering and Playwright layout/fidelity testing. (Clearly label as a front-end UI replica with mock data, not an official MGIT production system.)

### 2.10 `MS-office` — **Lab Build**
- **Repository URL:** https://github.com/learnerforge/MS-office
- **Default Branch / License / Stats:** `main` · Apache-2.0 (API) / MIT (README note) · 0 stars · 0 forks · 5 contributions (`learnerforge`) · last pushed 2026-09-04
- **Purpose:** Programmatic PowerPoint, Word, and Excel generation in Node.js with Express REST API and Microsoft Copilot plugin manifest/OpenAPI specification.
- **Technology:** JavaScript (Node.js), Express 4.21, PptxGenJS 4.0.1, docxtemplater 3.53.0, ExcelJS 4.4.0, OpenAPI YAML.
- **Actual Implemented Functionality:** Generator modules (`pptx-generator.js`, `docx-generator.js`, `xlsx-generator.js`), REST endpoints (`/api/pptx/create`, `/api/docx/create`, `/api/xlsx/create`), Copilot plugin manifest.
- **Relevant Source Files:** `src/modules/`, `src/api/server.js`, `src/index.js`, `src/test.js`, `copilot-plugin/`.
- **Evidence:** README, root listing, commit history.
- **Portfolio Presentation:** Optional minor entry or omit from main spotlight to keep portfolio focused (note: repo has committed `node_modules/` and license discrepancy between Apache-2.0 file and MIT README note).

### 2.11 `NexaSite` — **Lab Build**
- **Repository URL:** https://github.com/learnerforge/NexaSite
- **Default Branch / License / Stats:** `master` · no license detected · 0 stars · 0 forks · 8 contributions (`learnerforge`) · last pushed 2026-06-03
- **Purpose:** Responsive business landing page template with hero, services grid, filterable portfolio modal, validated contact form, and 3-mode theme system.
- **Technology:** React 19, Vite 6, Tailwind CSS v4, Lucide React, AOS scroll animations.
- **Actual Implemented Functionality:** Multi-section responsive UI, `IntersectionObserver` scroll spy, localStorage theme switcher (Dark, Blue, Dust), client-side form validation.
- **Relevant Source Files:** `src/App.jsx`, `src/main.jsx`, `vite.config.js`, `package.json`.
- **Evidence:** README, root listing, commit history.
- **Portfolio Presentation:** Lower priority / archive note — earlier learning project superseded in ambition by `portfolio-6606` and `OPP-Track`.

### 2.12 `learnerforge` (GitHub Profile & Showcase Site) — **Meta / Reference**
- **Repository URL:** https://github.com/learnerforge/learnerforge
- **Live URL:** https://learnerforge.github.io/learnerforge/
- **Default Branch / License / Stats:** `main` · no license detected · 1 star · 0 forks · 51 owner contributions (+ 190 `github-actions[bot]`) · last pushed 2027-01-01
- **Purpose:** GitHub profile README with automated live-activity updates plus a static HTML/CSS/JS interactive showcase page.
- **Technology:** HTML, CSS, JavaScript, Python/scripts, GitHub Actions automation.
- **Relevant Source Files:** `README.md`, `activity.json`, `site/` (`index.html`, `script.js`, `styles.css`), `scripts/`, `tests/`, `.github/`.
- **Evidence:** README, `site/` listing, commit history.
- **Portfolio Presentation:** Reference link / meta link, not duplicated as a major project card.

### 2.13 `portfolio-6606` (This Repository)
- **Repository URL:** https://github.com/learnerforge/portfolio-6606
- **Default Branch / Status:** `main` · Phase 00 (foundation docs in progress, no website built yet).

---

## 3. Forked Public Repositories (6) — Clear Upstream Attribution

> **Accuracy Rule:** Never present forked repository code as solely authored by `learnerforge`. Only verified owner contributions may be highlighted, clearly naming the upstream parent.

| Repository | Upstream Parent | `learnerforge` Commits (GitHub API) | Summary | Portfolio Presentation |
| --- | --- | --- | --- | --- |
| [`SkillGapAI_Project`](https://github.com/learnerforge/SkillGapAI_Project) | `saiuday07/SkillGapAI_Project` | **10** (vs `saiuday07`: 7) | ML employability / skill-gap analyzer with resume parsing, course SQLite engine, React frontend, and Colab deploy notebook | Collaborative project card (crediting upstream/co-author) |
| [`resume-screening-ml`](https://github.com/learnerforge/resume-screening-ml) | `Gugilla-Aakash/resume-screening-ml` | **9** (vs `Gugilla-Aakash`: 19) | FastAPI + NLP resume/JD matching (TF-IDF, optional SentenceTransformers, skill taxonomy, fairness heuristic scan) | Collaborative project card (crediting upstream author) |
| [`smart-mobility-insights`](https://github.com/learnerforge/smart-mobility-insights) | `saiuday07/smart-mobility-insights` | **5** (vs `saiuday07`: 11) | Django 5.2 + SQLite mobility insights prototype (Leaflet route planner, FASTag/traffic/weather APIs) | Collaborative project card (crediting upstream author) |
| [`research-regain-windows`](https://github.com/learnerforge/research-regain-windows) | `thinker047/research-regain` | **2** (vs `thinker047`: 52) | Evidence-led Windows Focus Guard research & early C++/AppLocker prototype | Optional research-interest mention (minor contributor) |
| [`thesys-core`](https://github.com/learnerforge/thesys-core) | `Sreehari05055/thesys-core` | **0** visible (`Sreehari05055`: 55) | Open-source academic paper research workspace (AGPL-3.0) | Do **not** showcase as built work (fork only) |
| [`buildbot`](https://github.com/learnerforge/buildbot) | `buildbot/buildbot` | **0** visible | Python CI testing framework (GPL-2.0) | Do **not** showcase as built work (fork only) |

---

## 4. Verified Technical Stack Evidence (Cross-Repository)

- **Languages:** Python, TypeScript, JavaScript, C++17, HTML5, CSS3, SQL/PLpgSQL, PowerShell/Shell.
- **AI / ML / CV:** ONNX Runtime, NumPy (custom ridge/logistic critic), scikit-learn (in collaborative `SkillGapAI_Project`), NLP / TF-IDF / SentenceTransformers (in collaborative `resume-screening-ml`), LLM API integration (Gemini / OpenAI / Groq with local fallbacks).
- **Web & APIs:** React 18/19, Vite, Tailwind CSS, React Router, Zustand, React Flow, FastAPI, Django 5.2, Flask + Socket.IO, Express.
- **Data & Storage:** PostgreSQL (SQLAlchemy 2.0 async / Alembic / preparatory migrations), SQLite, JSON canonical dataset pipelines with checksum/integrity verification.
- **Systems & Tooling:** Win32 / GDI+ / CMake / CTest, Git automation, Docker / docker-compose, GitHub Actions, CodeQL, secret scanning, Playwright / jsdom / ruff.

---

## 5. Pending Verification Items Before Publishing Copy

1. Confirm which contact channels to display publicly (`bakkeraganesh@gmail.com`, LinkedIn, GitHub, exclude institutional email `bganesh_csm246606@mgit.ac.in`).
2. Confirm current "Open to" status (internships, research, hackathons, open source).
3. Confirm whether to publish exact test/benchmark counts from `Anime-AI` (e.g., 309 cases, 0.181 s/frame) and `OPP-Track` (dataset counts) after re-verifying against live CI/code, or keep copy qualitative and strictly factual.
4. Confirm exact contributor roles on `SkillGapAI_Project`, `resume-screening-ml`, `smart-mobility-insights`, and `research-regain-windows`.
5. Confirm whether `portfolio-6606` should link to `https://learnerforge.github.io/learnerforge/` and/or replace it later.
