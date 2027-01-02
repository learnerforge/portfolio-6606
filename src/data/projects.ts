export type OwnershipType = 'original' | 'collaborative-fork';
export type ProjectTier = 'featured' | 'lab' | 'foundation' | 'collaboration';

export interface ProjectRecord {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly repoName: string;
  readonly tier: ProjectTier;
  readonly ownership: OwnershipType;
  readonly upstreamRepo?: string;
  readonly contributorNote?: string;
  readonly repoUrl: string;
  readonly liveUrl?: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly license: string;
  readonly lastPushed: string;
}

export const FEATURED_PROJECTS: readonly ProjectRecord[] = [
  {
    id: 'push-to-github',
    index: '01',
    title: 'URGithub',
    repoName: 'push-to-github',
    tier: 'featured',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/push-to-github',
    summary:
      'Local, security-first Git repository manager that discovers, scans, synchronizes clean repositories, pushes exact validated commit SHAs, and writes an HTML activity report with zero third-party Python runtime dependencies.',
    highlights: [
      'Fail-closed secret and outgoing binary history scanning',
      'Credentialed-URL stripping and fast-forward-only synchronization',
      'Automated tests, CodeQL, and secret-scan workflows',
    ],
    stack: ['Python', 'Git CLI', 'HTML/CSS', 'GitHub Actions'],
    license: 'MIT',
    lastPushed: '2026-12-18',
  },
  {
    id: 'anime-ai',
    index: '02',
    title: 'ANIME-MIND',
    repoName: 'Anime-AI',
    tier: 'featured',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/Anime-AI',
    summary:
      'Local 2.5D layered anime animation production engine designed around a 6 GB laptop GPU budget, accompanied by a 25-document engineering specification.',
    highlights: [
      'End-to-end pipeline: keyframes, upscale, depth, matte, semantic plates, parallax, QC, and FFmpeg encode',
      'Pure NumPy visual quality critic (ridge + logistic regression)',
      'Explicit provenance and hardware feasibility documentation',
    ],
    stack: ['Python', 'ONNX Runtime', 'NumPy', 'FFmpeg'],
    license: 'Apache-2.0',
    lastPushed: '2027-01-01',
  },
  {
    id: 'opp-track',
    index: '03',
    title: 'OPP-Track',
    repoName: 'OPP-Track',
    tier: 'featured',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/OPP-Track',
    liveUrl: 'https://opp-track.vercel.app',
    summary:
      'Student-first opportunity discovery catalogue spanning nine categories with a data-quality-first pipeline separating scrapers, canonical data, validation, and publication.',
    highlights: [
      'Multi-source Python scrapers with schema and integrity verification gates',
      'React/Vite frontend paired with Vercel serverless functions',
      'Transparently documents known stale snapshot status and disabled admin writes',
    ],
    stack: ['Python', 'TypeScript', 'React', 'Vite', 'Vercel'],
    license: 'MIT (README)',
    lastPushed: '2027-01-01',
  },
  {
    id: 'repo-analyzer',
    index: '04',
    title: 'AI GitHub Repository Analyzer',
    repoName: 'AI-GitHub-Repository-Analyzer',
    tier: 'featured',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/AI-GitHub-Repository-Analyzer',
    summary:
      'Deterministic repository analyzer scoring GitHub repositories across nine quality dimensions with modular rule-based engines and optional external LLM providers.',
    highlights: [
      'Zero-config local heuristic analysis (architecture, security, dependency, git intelligence)',
      'FastAPI REST API with JWT authentication routes and Docker Compose setup',
      'Optional Gemini, Groq, and OpenAI provider adapters',
    ],
    stack: ['Python', 'FastAPI', 'Pydantic', 'Docker'],
    license: 'MIT',
    lastPushed: '2026-08-30',
  },
  {
    id: 'pathforge-ai',
    index: '05',
    title: 'PathForge AI',
    repoName: 'Roadmaps-generator',
    tier: 'featured',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/Roadmaps-generator',
    summary:
      'Full-stack career roadmap platform importing roadmap.sh tech paths into interactive node graphs enriched with cached AI explanations, quizzes, and study plans.',
    highlights: [
      'Async FastAPI backend with SQLAlchemy 2.0, PostgreSQL 16, and Alembic migrations',
      'React Flow interactive dependency graph with zoom/pan and progress tracking',
      'Containerized Docker Compose development workflow',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Vite'],
    license: 'Not specified',
    lastPushed: '2026-08-01',
  },
];

export const LAB_BUILDS: readonly ProjectRecord[] = [
  {
    id: 'remote-mouse',
    index: '01',
    title: 'Remote Mouse',
    repoName: 'Remote_Mouse',
    tier: 'lab',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/Remote_Mouse',
    summary:
      'Zero-install browser touchpad and media remote for laptops powered by Flask, Socket.IO, and pyautogui, with optional Cloudflare tunnel access.',
    highlights: [
      'Pairing-code auth, rate limiting, CORS checks, and PII-redacted logging',
      'Interactive REPL control panel and setup wizard',
    ],
    stack: ['Python', 'Flask', 'Socket.IO', 'JavaScript'],
    license: 'MIT',
    lastPushed: '2026-08-22',
  },
  {
    id: 'responsive-2d-character',
    index: '02',
    title: 'Responsive 2D Character',
    repoName: 'Responsive-2D-character',
    tier: 'lab',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/Responsive-2D-character',
    summary:
      'Lightweight C++17 / Win32 / GDI+ Windows taskbar pet with critically damped spring physics for cursor eye/head tracking, idle states, and click hops.',
    highlights: [
      'Per-monitor v2 DPI awareness and layered click-through window',
      'CTest unit tests for spring math and state machine logic',
    ],
    stack: ['C++17', 'Win32', 'GDI+', 'CMake', 'CTest'],
    license: 'MIT',
    lastPushed: '2026-08-16',
  },
  {
    id: 'campus-website',
    index: '03',
    title: 'CampX Portal UI Replica',
    repoName: 'CAMPUS_WEBSITE',
    tier: 'lab',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/CAMPUS_WEBSITE',
    summary:
      'Front-end mock-data UI replica of the MGIT CampX portal with role-aware dashboards, student/faculty views, and automated layout/contrast audits. Not an official production system.',
    highlights: [
      'Role-guarded React Router views backed by structured mock data',
      'Playwright and jsdom scripts auditing overflow, contrast, and token coverage',
    ],
    stack: ['React', 'Vite', 'React Router', 'Playwright'],
    license: 'MIT',
    lastPushed: '2026-10-22',
  },
  {
    id: 'gate-da-2027',
    index: '04',
    title: 'GATE DA 2027 Study System',
    repoName: 'My-Github-GATE-2027',
    tier: 'foundation',
    ownership: 'original',
    repoUrl: 'https://github.com/learnerforge/My-Github-GATE-2027',
    summary:
      'Structured preparation repository for GATE Data Science & Artificial Intelligence with syllabus plans, detailed notes, Mermaid diagrams, and validation scripts.',
    highlights: [
      'Strict non-fabrication policy for PYQ mappings and worked solutions',
      'Continuous foundation work in linear algebra, probability, and ML',
    ],
    stack: ['Markdown', 'HTML', 'Python', 'Mermaid'],
    license: 'Not specified',
    lastPushed: '2027-01-01',
  },
];

export const COLLABORATIVE_FORKS: readonly ProjectRecord[] = [
  {
    id: 'skillgap-ai',
    index: '01',
    title: 'SkillGapAI_Project',
    repoName: 'SkillGapAI_Project',
    tier: 'collaboration',
    ownership: 'collaborative-fork',
    upstreamRepo: 'saiuday07/SkillGapAI_Project',
    contributorNote: '10 learnerforge commits · 7 upstream commits (GitHub API snapshot)',
    repoUrl: 'https://github.com/learnerforge/SkillGapAI_Project',
    summary:
      'ML employability and skill-gap analyzer featuring resume parsing, course SQLite engine, React frontend, and Colab deployment notebook.',
    highlights: [],
    stack: ['Python', 'scikit-learn', 'SQLite', 'React'],
    license: 'Not specified',
    lastPushed: '2026-08-27',
  },
  {
    id: 'resume-screening-ml',
    index: '02',
    title: 'resume-screening-ml',
    repoName: 'resume-screening-ml',
    tier: 'collaboration',
    ownership: 'collaborative-fork',
    upstreamRepo: 'Gugilla-Aakash/resume-screening-ml',
    contributorNote: '9 learnerforge commits · 19 upstream commits (GitHub API snapshot)',
    repoUrl: 'https://github.com/learnerforge/resume-screening-ml',
    summary:
      'FastAPI and NLP resume-to-job-description matcher with TF-IDF cosine scoring, optional SentenceTransformers mode, skill taxonomy, and heuristic fairness scans.',
    highlights: [],
    stack: ['Python', 'FastAPI', 'spaCy', 'JavaScript'],
    license: 'MIT',
    lastPushed: '2026-08-15',
  },
  {
    id: 'smart-mobility-insights',
    index: '03',
    title: 'smart-mobility-insights',
    repoName: 'smart-mobility-insights',
    tier: 'collaboration',
    ownership: 'collaborative-fork',
    upstreamRepo: 'saiuday07/smart-mobility-insights',
    contributorNote: '5 learnerforge commits · 11 upstream commits (GitHub API snapshot)',
    repoUrl: 'https://github.com/learnerforge/smart-mobility-insights',
    summary:
      'Django 5.2 and SQLite smart mobility prototype combining open datasets with a Leaflet route planner and traffic/toll/weather APIs.',
    highlights: [],
    stack: ['Python', 'Django', 'SQLite', 'Leaflet'],
    license: 'Not specified',
    lastPushed: '2026-12-24',
  },
  {
    id: 'research-regain-windows',
    index: '04',
    title: 'research-regain-windows',
    repoName: 'research-regain-windows',
    tier: 'collaboration',
    ownership: 'collaborative-fork',
    upstreamRepo: 'thinker047/research-regain',
    contributorNote: '2 learnerforge commits · 52 upstream commits (GitHub API snapshot)',
    repoUrl: 'https://github.com/learnerforge/research-regain-windows',
    summary:
      'Evidence-led research and early C++/AppLocker prototype exploring strict, privacy-default website and application focus controls on Windows.',
    highlights: [],
    stack: ['C++', 'PowerShell', 'CMake'],
    license: 'Not specified',
    lastPushed: '2026-12-29',
  },
];

export const ALL_PROJECTS: readonly ProjectRecord[] = [
  ...FEATURED_PROJECTS,
  ...LAB_BUILDS,
  ...COLLABORATIVE_FORKS,
];
