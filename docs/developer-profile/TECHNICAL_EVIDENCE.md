# Technical Evidence Matrix — `learnerforge`

> **Purpose:** Map every technical skill and engineering practice that may appear on `portfolio-6606` to verifiable source repositories and file paths. No skill may be listed without at least one public source link.  
> **Snapshot Date:** 2027-01-01

---

## 1. Programming Languages

| Language | Evidence Status | Primary Public Evidence |
| --- | --- | --- |
| Python | `VERIFIED` | [`push-to-github`](https://github.com/learnerforge/push-to-github/tree/main/urgithub_core), [`Anime-AI`](https://github.com/learnerforge/Anime-AI/tree/main/engine/anime_mind), [`OPP-Track`](https://github.com/learnerforge/OPP-Track/tree/master/scripts), [`AI-GitHub-Repository-Analyzer`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/tree/master/backend), [`Roadmaps-generator`](https://github.com/learnerforge/Roadmaps-generator/tree/master/backend), [`Remote_Mouse`](https://github.com/learnerforge/Remote_Mouse/tree/main/src) |
| TypeScript | `VERIFIED` | [`OPP-Track`](https://github.com/learnerforge/OPP-Track/blob/master/package.json) (`app/`, `api/`, `tsconfig.json`) |
| JavaScript | `VERIFIED` | [`CAMPUS_WEBSITE`](https://github.com/learnerforge/CAMPUS_WEBSITE/tree/main/src), [`NexaSite`](https://github.com/learnerforge/NexaSite/tree/master/src), [`MS-office`](https://github.com/learnerforge/MS-office/tree/main/src), [`learnerforge`](https://github.com/learnerforge/learnerforge/tree/main/site) |
| C++17 | `VERIFIED` | [`Responsive-2D-character`](https://github.com/learnerforge/Responsive-2D-character/tree/main/src/character) (Win32 / GDI+ / CMake / CTest) |
| HTML5 & CSS3 | `VERIFIED` | [`learnerforge`](https://github.com/learnerforge/learnerforge/tree/main/site), [`OPP-Track`](https://github.com/learnerforge/OPP-Track/tree/master/app), [`CAMPUS_WEBSITE`](https://github.com/learnerforge/CAMPUS_WEBSITE/tree/main/src), [`Remote_Mouse`](https://github.com/learnerforge/Remote_Mouse/tree/main/frontend) |
| SQL / PLpgSQL | `VERIFIED` | [`OPP-Track/db/`](https://github.com/learnerforge/OPP-Track/tree/master/db), [`Roadmaps-generator/backend/alembic/`](https://github.com/learnerforge/Roadmaps-generator/tree/master/backend/alembic) |
| PowerShell / Shell / Batch | `VERIFIED` | [`Remote_Mouse`](https://github.com/learnerforge/Remote_Mouse/tree/main/scripts), [`Responsive-2D-character`](https://github.com/learnerforge/Responsive-2D-character/tree/main/scripts), [`push-to-github`](https://github.com/learnerforge/push-to-github) |

---

## 2. AI, Machine Learning & Computer Vision

| Capability | Evidence Status | Source & Context |
| --- | --- | --- |
| ONNX Runtime inference pipelines | `VERIFIED` | [`Anime-AI/engine/anime_mind/`](https://github.com/learnerforge/Anime-AI/tree/main/engine/anime_mind) (`onnx_depth.py`, `matte.py`, `semantic.py`, `upscale.py`) |
| Classical ML (NumPy ridge / logistic critic) | `VERIFIED` | [`Anime-AI/engine/anime_mind/learned.py`](https://github.com/learnerforge/Anime-AI/blob/main/engine/anime_mind/learned.py) |
| Video / FFmpeg frame assembly & QC | `VERIFIED` | [`Anime-AI/engine/run_all.py`](https://github.com/learnerforge/Anime-AI/blob/main/engine/run_all.py) (`qc.py`, `render.py`, `parallax.py`) |
| Text summarization & heuristic scoring | `VERIFIED` | [`AI-GitHub-Repository-Analyzer/backend/models/`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/tree/master/backend/models) |
| LLM API integration with local fallback | `VERIFIED` | [`Roadmaps-generator/backend/`](https://github.com/learnerforge/Roadmaps-generator/tree/master/backend) (Gemini/OpenAI); [`AI-GitHub-Repository-Analyzer`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer) (`localai`/Gemini/Groq/OpenAI) |
| NLP / resume matching & skill-gap ML *(collaborative)* | `USER CONFIRMATION REQUIRED` (exact role) | Forks: [`resume-screening-ml`](https://github.com/learnerforge/resume-screening-ml) (9 commits), [`SkillGapAI_Project`](https://github.com/learnerforge/SkillGapAI_Project) (10 commits) |
| Probability, Statistics, Linear Algebra (study) | `VERIFIED` (in progress) | [`My-Github-GATE-2027`](https://github.com/learnerforge/My-Github-GATE-2027) (91 commits) |

---

## 3. Web, Backend & Data Systems

| Capability | Evidence Status | Source |
| --- | --- | --- |
| React 18 / 19 + Vite | `VERIFIED` | [`OPP-Track`](https://github.com/learnerforge/OPP-Track/blob/master/package.json), [`CAMPUS_WEBSITE`](https://github.com/learnerforge/CAMPUS_WEBSITE), [`Roadmaps-generator`](https://github.com/learnerforge/Roadmaps-generator), [`NexaSite`](https://github.com/learnerforge/NexaSite) |
| Tailwind CSS v3 / v4 | `VERIFIED` | [`OPP-Track`](https://github.com/learnerforge/OPP-Track/blob/master/package.json), [`Roadmaps-generator`](https://github.com/learnerforge/Roadmaps-generator), [`NexaSite`](https://github.com/learnerforge/NexaSite) |
| FastAPI + Pydantic | `VERIFIED` | [`AI-GitHub-Repository-Analyzer`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/blob/master/backend/main.py), [`Roadmaps-generator`](https://github.com/learnerforge/Roadmaps-generator/tree/master/backend) |
| Flask + Socket.IO real-time | `VERIFIED` | [`Remote_Mouse/src/server.py`](https://github.com/learnerforge/Remote_Mouse/blob/main/src/server.py) |
| Express REST + OpenAPI | `VERIFIED` | [`MS-office/src/api/server.js`](https://github.com/learnerforge/MS-office/blob/main/src/api/server.js) |
| Django 5.2 *(collaborative)* | `USER CONFIRMATION REQUIRED` (exact role) | Fork: [`smart-mobility-insights`](https://github.com/learnerforge/smart-mobility-insights) (5 commits) |
| Vercel Serverless & Blob | `VERIFIED` | [`OPP-Track/api/`](https://github.com/learnerforge/OPP-Track/tree/master/api) & [`package.json`](https://github.com/learnerforge/OPP-Track/blob/master/package.json) |
| PostgreSQL / SQLAlchemy Async / Alembic | `VERIFIED` | [`Roadmaps-generator/backend/`](https://github.com/learnerforge/Roadmaps-generator/tree/master/backend) |
| Data scraping, canonical schemas & integrity gates | `VERIFIED` | [`OPP-Track/scripts/`](https://github.com/learnerforge/OPP-Track/tree/master/scripts) (`verify_published_data.py`, `audit_catalogue.py`, `validate-data.mjs`) |

---

## 4. Engineering Discipline, Security & Testing

| Practice | Evidence Status | Source |
| --- | --- | --- |
| Zero-dep Python automation & exact-SHA Git safety | `VERIFIED` | [`push-to-github/urgithub_core/`](https://github.com/learnerforge/push-to-github/tree/main/urgithub_core) (`gitops.py`, `scan.py`, `sync.py`, `journal.py`) |
| Secret scanning, CodeQL & CI workflows | `VERIFIED` | [`push-to-github/.github/`](https://github.com/learnerforge/push-to-github/tree/main/.github), [`Roadmaps-generator`](https://github.com/learnerforge/Roadmaps-generator) (`cc843b4`), [`AI-GitHub-Repository-Analyzer`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer), [`Remote_Mouse`](https://github.com/learnerforge/Remote_Mouse) |
| Containerization (Docker / Compose) | `VERIFIED` | [`AI-GitHub-Repository-Analyzer`](https://github.com/learnerforge/AI-GitHub-Repository-Analyzer/blob/master/docker-compose.yml), [`Roadmaps-generator`](https://github.com/learnerforge/Roadmaps-generator/blob/master/docker-compose.yml) |
| Browser layout, contrast & fidelity automation (Playwright / jsdom) | `VERIFIED` | [`CAMPUS_WEBSITE/scripts/`](https://github.com/learnerforge/CAMPUS_WEBSITE/tree/main/scripts) |
| Native C++ unit testing (CTest) | `VERIFIED` | [`Responsive-2D-character/tests/`](https://github.com/learnerforge/Responsive-2D-character/tree/main/tests) |
| Security-minded networking (pairing auth, CORS, rate limit, PII redaction) | `VERIFIED` | [`Remote_Mouse/README.md`](https://github.com/learnerforge/Remote_Mouse/blob/main/README.md) |
| Long-form architectural documentation | `VERIFIED` | [`Anime-AI/project/`](https://github.com/learnerforge/Anime-AI/tree/main/project) (25-doc spec), [`OPP-Track/docs/engineering/`](https://github.com/learnerforge/OPP-Track/tree/master/docs/engineering), [`Responsive-2D-character/docs/`](https://github.com/learnerforge/Responsive-2D-character/tree/main/docs) |

---

## 5. Claims Explicitly Held Back Pending Verification

- Specific numerical runtime metrics in `Anime-AI` (`0.181 s/frame`, `309 cases`, `60 checks`) — documented in README, not independently re-executed in this session.
- Specific speed claim in `AI-GitHub-Repository-Analyzer` ("under 30 seconds") — not benchmarked in this session.
- Memory target in `Responsive-2D-character` ("5 MB working-set budget") — verify measured exe RAM before publishing as achieved.
- Dataset counts in `OPP-Track` (2,887 vs 3,869) — README itself flags mismatch/staleness.
- Dataset counts in `Roadmaps-generator` (87 roadmaps / 9,444 topics) — verify against seed output before quoting.
