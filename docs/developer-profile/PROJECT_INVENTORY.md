# Public Project Inventory — `learnerforge`

> **Snapshot Date:** 2027-01-02  
> **Source API:** https://api.github.com/users/learnerforge/repos (19 public repositories total: 13 non-fork including `portfolio-6606`, 6 forks).  
> **Rule:** Original repositories and forked repositories are strictly separated. Upstream code is never attributed solely to `learnerforge`.

---

## 1. Original (Non-Fork) Public Repositories

### 1.1 `push-to-github` (URGithub) — **Tier 1 Featured**
- **URL:** https://github.com/learnerforge/push-to-github
- **Branch / License / Activity:** `main` · MIT · 10 stars · 0 forks · 96 owner commits · last pushed 2026-12-18
- **Description:** Safety-first local Git repository manager that discovers, scans, synchronizes clean repositories, pushes exact validated commit SHAs, and generates an HTML activity report with zero third-party Python runtime dependencies.
- **Primary Stack:** Python (3.11–3.15 per README badge), HTML, CSS, Batchfile; GitHub Actions (tests, CodeQL, secret scan).
- **Implemented Functionality:** Discovery reconciled with `gh repo list`, bounded polling/watcher, pattern-based secret scanning, fail-closed outgoing binary blob checks, credentialed-URL stripping, fast-forward-only sync, exact-SHA push + remote verification, journaling, `report.html`, setup wizard, scheduler/tray/GUI modules. README explicitly notes interactive GUI visual/runtime testing is incomplete and dirty-worktree auto-commit/shutdown push are disabled.
- **Key Source Paths:** [`urgithub.py`](https://github.com/learnerforge/push-to-github/blob/main/urgithub.py), [`urgithub_core/`](https://github.com/learnerforge/push-to-github/tree/main/urgithub_core), [`tests/`](https://github.com/learnerforge/push-to-github/tree/main/tests), [`.github/`](https://github.com/learnerforge/push-to-github/tree/main/.github).
- **Portfolio Role:** Lead flagship case study (systems automation, security-first design, honest scope boundaries).

### 1.2 `Anime-AI` (ANIME-MIND) — **Tier 1 Featured**
- **URL:** https://github.com/learnerforge/Anime-AI
- **Branch / License / Activity:** `main` · Apache-2.0 · 0 stars · 3 forks · 14 owner commits · last pushed 2027-01-01
- **Description:** Local 2.5D layered anime animation production engine designed for a 6 GB laptop GPU budget, accompanied by a 25-document engineering specification.
- **Primary Stack:** Python, ONNX Runtime, NumPy (ridge + logistic regression quality critic), FFmpeg.
- **Implemented Functionality:** End-to-end runner (`engine/run_all.py`) orchestrating keyframe generation, upscaling, depth estimation, ISNet matte, SegFormer semantic plates, 2.5D parallax camera, atmosphere, QC gate (identity, flicker, exposed fill), FFmpeg encode, and automated selftest/testcase scripts.
- **Key Source Paths:** [`engine/run_all.py`](https://github.com/learnerforge/Anime-AI/blob/main/engine/run_all.py), [`engine/anime_mind/`](https://github.com/learnerforge/Anime-AI/tree/main/engine/anime_mind), [`project/`](https://github.com/learnerforge/Anime-AI/tree/main/project), [`DATA.md`](https://github.com/learnerforge/Anime-AI/blob/main/DATA.md), [`bench/`](https://github.com/learnerforge/Anime-AI/tree/main/bench).
- **Caveat:** README reports specific timings and 309 test cases; classify numeric metrics as `USER CONFIRMATION REQUIRED` until independently reproduced.
- **Portfolio Role:** Lead flagship case study (applied CV, ONNX inference, hardware-constrained systems engineering).

### 1.3 `OPP-Track` — **Tier 1 Featured**
- **URL:** https://github.com/learnerforge/OPP-Track · **Configured Live URL:** https://opp-track.vercel.app
- **Branch / License / Activity:** `master` · MIT stated in README (no license file detected by API) · 1 star · 0 forks · 693 owner commits · last pushed 2027-01-01
- **Description:** Student-first opportunity discovery catalogue spanning 9 opportunity categories with a data-quality-first pipeline.
- **Primary Stack:** Python (scrapers/validation/audit), TypeScript, React 18.3, Vite 6, Tailwind CSS v4, Radix UI, Vercel serverless API (`api/`), Vercel Blob, preparatory PostgreSQL/PLpgSQL migrations.
- **Implemented Functionality:** Multi-source Python scrapers, canonical dataset pipeline, validation/audit/integrity checks, React/Vite app (`app/`), Vercel serverless functions (`api/`), Node regression test suite and Python tests. README honestly discloses stale public snapshot mismatch (2,887 published vs 3,869 audited), disabled admin writes, and preparatory DB migrations.
- **Key Source Paths:** [`package.json`](https://github.com/learnerforge/OPP-Track/blob/master/package.json), [`app/`](https://github.com/learnerforge/OPP-Track/tree/master/app), [`api/`](https://github.com/learnerforge/OPP-Track/tree/master/api), [`scripts/`](https://github.com/learnerforge/OPP-Track/tree/master/scripts), [`db/`](https://github.com/learnerforge/OPP-Track/tree/master/db), [`tests/`](https://github.com/learnerforge/OPP-Track/tree/master/tests).
- **Portfolio Role:** Flagship full-stack + data engineering case study. Do **not** describe stale snapshot counts as live production counts.

### 1.4 `AI-GitHub-Repository-Analyzer` — **Tier 1 Featured**
- **URL:** https://github.com/learnerforge/AI-GitHub-Repository-Analyzer
- **Branch / License / Activity:** `master` · MIT · 0 stars · 0 forks · 47 owner commits · last pushed 2026-08-30
- **Description:** Deterministic repository analyzer scoring GitHub repos across 9 quality dimensions with optional external LLM providers.
- **Primary Stack:** Python 3.11+, FastAPI, Pydantic, vanilla HTML/CSS/JS SPA, Docker Compose, optional Gemini/Groq/OpenAI providers, GitHub Actions CI.
- **Implemented Functionality:** FastAPI REST API + JWT auth routes, cached GitHub API client, heuristic/rule-based analysis engines (architecture, security, dependency, git intelligence), local TextRank summarizer, Q-learning/worker scripts, single-page frontend.
- **Key Source Paths:** [`backend/engines/`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/tree/master/backend/engines), [`backend/main.py`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/blob/master/backend/main.py), [`frontend/index.html`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/blob/master/frontend/index.html), [`workers/`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/tree/master/workers), [`docker-compose.yml`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/blob/master/docker-compose.yml).
- **Caveat:** Do not publish "under 30 seconds" as a verified benchmark without measured run evidence.
- **Portfolio Role:** Featured backend/analysis-engine case study.

### 1.5 `Roadmaps-generator` (PathForge AI) — **Tier 1 Featured**
- **URL:** https://github.com/learnerforge/Roadmaps-generator
- **Branch / License / Activity:** `master` · No license detected · 0 stars · 0 forks · 28 owner commits · last pushed 2026-08-01
- **Description:** AI-augmented career roadmap platform importing roadmap.sh paths as interactive node graphs with explanations, quizzes, project ideas, and study plans.
- **Primary Stack:** Python 3.11, FastAPI 0.115, SQLAlchemy 2.0 async, PostgreSQL 16 (asyncpg), Alembic, React 18, Vite 6, Tailwind CSS 3.4, Zustand 4, React Flow, Docker Compose, Gemini/OpenAI fallback.
- **Implemented Functionality:** Async FastAPI backend, Alembic migrations, roadmap seeding and connectivity analysis scripts, cached AI explanations, auth (JWT + bcrypt), React Flow interactive graph frontend.
- **Key Source Paths:** [`backend/`](https://github.com/learnerforge/Roadmaps-generator/tree/master/backend), [`frontend/`](https://github.com/learnerforge/Roadmaps-generator/tree/master/frontend), [`docker-compose.yml`](https://github.com/learnerforge/Roadmaps-generator/blob/master/docker-compose.yml), [`docs/`](https://github.com/learnerforge/Roadmaps-generator/tree/master/docs).
- **Caveat:** README's dataset counts (87 roadmaps / 9,444 topics) are repo-README claims; verify before quoting exact figures.
- **Portfolio Role:** Featured full-stack relational + graph UI case study.

### 1.6 `Remote_Mouse` — **Tier 2 Lab Build**
- **URL:** https://github.com/learnerforge/Remote_Mouse
- **Branch / License / Activity:** `main` · MIT · 1 star · 0 forks · 37 owner commits · last pushed 2026-08-22
- **Description:** Zero-install browser-based wireless touchpad and media remote for laptops using local Flask + Socket.IO server and optional Cloudflare tunnel.
- **Primary Stack:** Python 3.10+, Flask, Socket.IO, pyautogui, HTML/CSS/JS, PowerShell/Shell, ruff, GitHub Actions CI.
- **Key Source Paths:** [`src/`](https://github.com/learnerforge/Remote_Mouse/tree/main/src) (`cli.py`, `server.py`, `email_service.py`), [`frontend/`](https://github.com/learnerforge/Remote_Mouse/tree/main/frontend), [`tests/`](https://github.com/learnerforge/Remote_Mouse/tree/main/tests), [`docs/`](https://github.com/learnerforge/Remote_Mouse/tree/main/docs).
- **Portfolio Role:** Compact Lab Build card (real-time networking, practical utility, pairing/CORS/rate-limit security hygiene).

### 1.7 `Responsive-2D-character` — **Tier 2 Lab Build**
- **URL:** https://github.com/learnerforge/Responsive-2D-character
- **Branch / License / Activity:** `main` · MIT · 0 stars · 0 forks · 2 owner commits · last pushed 2026-08-16
- **Description:** Lightweight C++17 / Win32 / GDI+ Windows taskbar pet with cursor eye/head tracking, critically damped spring physics, idle states, and click reaction.
- **Primary Stack:** C++17, Win32 API, GDI+, CMake, PowerShell, CTest.
- **Key Source Paths:** [`src/character/`](https://github.com/learnerforge/Responsive-2D-character/tree/main/src/character), [`src/main.cpp`](https://github.com/learnerforge/Responsive-2D-character/blob/main/src/main.cpp), [`tests/`](https://github.com/learnerforge/Responsive-2D-character/tree/main/tests), [`docs/`](https://github.com/learnerforge/Responsive-2D-character/tree/main/docs).
- **Caveat:** Re-measure runtime RAM before claiming the README's 5 MB target as achieved.
- **Portfolio Role:** Compact Lab Build card (native C++ systems, state machine & spring motion math — conceptually aligned with `portfolio-6606`).

### 1.8 `My-Github-GATE-2027` — **Tier 2 Foundations / Study**
- **URL:** https://github.com/learnerforge/My-Github-GATE-2027
- **Branch / License / Activity:** `main` · No license detected · 0 stars · 0 forks · 91 owner commits · last pushed 2027-01-01
- **Description:** Structured GATE Data Science & AI (DA) 2027 study repository with syllabus plans, notes, verified PYQ policy, worked solutions, Mermaid diagrams, and validation scripts.
- **Primary Stack:** Markdown, HTML, Python, Mermaid, GitHub Actions.
- **Key Source Paths:** [`README.md`](https://github.com/learnerforge/My-Github-GATE-2027/blob/main/README.md), [`syllabus-and-status/`](https://github.com/learnerforge/My-Github-GATE-2027/tree/main/syllabus-and-status), [`notes/`](https://github.com/learnerforge/My-Github-GATE-2027/tree/main/notes), [`scripts/`](https://github.com/learnerforge/My-Github-GATE-2027/tree/main/scripts).
- **Portfolio Role:** Foundations/learning entry showing ongoing probability, statistics, linear algebra, and ML rigor.

### 1.9 `CAMPUS_WEBSITE` (CampX Replica) — **Tier 2 Lab Build**
- **URL:** https://github.com/learnerforge/CAMPUS_WEBSITE
- **Branch / License / Activity:** `main` · MIT · 0 stars · 0 forks · 6 owner commits · last pushed 2026-10-22
- **Description:** Front-end UI replica of the MGIT CampX portal with role-aware views, mock REST data, and Playwright visual/layout audit scripts.
- **Primary Stack:** Vite 8, React 18, React Router 7, CSS custom properties, jsdom, Playwright.
- **Key Source Paths:** [`src/`](https://github.com/learnerforge/CAMPUS_WEBSITE/tree/main/src), [`scripts/`](https://github.com/learnerforge/CAMPUS_WEBSITE/tree/main/scripts).
- **Portfolio Role:** Compact Lab Build (explicitly labeled as a front-end mock-data replica, not an official MGIT production service).

### 1.10 `MS-office` — **Tier 3 Minor / Optional**
- **URL:** https://github.com/learnerforge/MS-office
- **Branch / License / Activity:** `main` · Apache-2.0 (LICENSE file) / MIT (README note) · 0 stars · 0 forks · 5 owner commits · last pushed 2026-09-04
- **Description:** Node.js programmatic generation of PowerPoint, Word, and Excel documents with Express REST API and Microsoft Copilot plugin manifest/OpenAPI spec.
- **Primary Stack:** JavaScript (Node.js), Express 4.21, PptxGenJS, docxtemplater, ExcelJS.
- **Portfolio Role:** Optional minor listing (note license discrepancy and committed `node_modules/` in that repo).

### 1.11 `NexaSite` — **Tier 3 Archive / Earlier Work**
- **URL:** https://github.com/learnerforge/NexaSite
- **Branch / License / Activity:** `master` · No license detected · 0 stars · 0 forks · 8 owner commits · last pushed 2026-06-03
- **Description:** Responsive business landing page template built with React 19, Vite 6, Tailwind CSS v4, Lucide React, and AOS.
- **Portfolio Role:** Earlier frontend template exercise; omit from primary spotlight.

### 1.12 `learnerforge` (Profile README & Showcase) — **Meta**
- **URL:** https://github.com/learnerforge/learnerforge · **Live:** https://learnerforge.github.io/learnerforge/
- **Branch / Activity:** `main` · 1 star · 51 owner commits (+ 190 `github-actions[bot]`) · last pushed 2027-01-01
- **Description:** Automated GitHub profile README and static HTML/CSS/JS interactive showcase.
- **Portfolio Role:** Cross-link / reference only.

### 1.13 `portfolio-6606` (This Repository)
- **URL:** https://github.com/learnerforge/portfolio-6606 · **Live target:** https://learnerforge.github.io/portfolio-6606/
- **Branch / Status:** `main` · Astro 7 static portfolio with TypeScript content modules, GSAP scroll experience, Three.js Mustang hero, responsive section components, typed project data, unit / Playwright / axe-core tests and GitHub Pages CI deployment.
- **Current Sections:** Hero, About, Selected Engineering Work, Lab Builds, Collaborative Repositories, Technical Evidence, Contact.
- **Current Curated Records:** 5 featured projects, 4 lab/foundation entries, 4 collaborative/forked entries.
- **Current Quality Gate:** Latest observed workflow on 2027-01-02 failed in 8 E2E tests; the CI log reports missing `#master-car` in the page and serious contrast failures in the About principles section. Do not label the current site production-ready until these are fixed.
- **Portfolio Content Audit:** [Frontend & Backend Audit](https://github.com/learnerforge/portfolio-6606/blob/main/docs/PORTFOLIO_FRONTEND_BACKEND_AUDIT.md).
- **Portfolio Role:** Primary professional portfolio; content accuracy, accessibility and visual-system integration are the next priorities.

---

## 2. Forked Public Repositories (6) — Clear Attribution

| Repository | Upstream Parent | `learnerforge` Commits | Stack / Focus | Portfolio Rule |
| --- | --- | --- | --- | --- |
| [`SkillGapAI_Project`](https://github.com/learnerforge/SkillGapAI_Project) | [`saiuday07/SkillGapAI_Project`](https://github.com/saiuday07/SkillGapAI_Project) | **10** (upstream: 7) | Python, scikit-learn, SQLite, React, Colab | Collaborative showcase; credit co-author/upstream & confirm exact role |
| [`resume-screening-ml`](https://github.com/learnerforge/resume-screening-ml) | [`Gugilla-Aakash/resume-screening-ml`](https://github.com/Gugilla-Aakash/resume-screening-ml) | **9** (upstream: 19) | FastAPI, spaCy/NLP, TF-IDF, optional SentenceTransformers, JS | Collaborative showcase; credit upstream & confirm exact role |
| [`smart-mobility-insights`](https://github.com/learnerforge/smart-mobility-insights) | [`saiuday07/smart-mobility-insights`](https://github.com/saiuday07/smart-mobility-insights) | **5** (upstream: 11) | Django 5.2, SQLite, Leaflet, mobility APIs | Collaborative showcase; credit upstream & confirm exact role |
| [`research-regain-windows`](https://github.com/learnerforge/research-regain-windows) | [`thinker047/research-regain`](https://github.com/thinker047/research-regain) | **2** (upstream: 52) | C++, PowerShell, CMake, Windows focus-guard research | Optional minor mention (do not claim ownership) |
| [`thesys-core`](https://github.com/learnerforge/thesys-core) | [`Sreehari05055/thesys-core`](https://github.com/Sreehari05055/thesys-core) | **0** visible | TypeScript, Python, AGPL-3.0 | **Exclude** from built work (fork only) |
| [`buildbot`](https://github.com/learnerforge/buildbot) | [`buildbot/buildbot`](https://github.com/buildbot/buildbot) | **0** visible | Python, TypeScript, GPL-2.0 | **Exclude** from built work (fork only) |
