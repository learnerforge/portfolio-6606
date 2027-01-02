export interface CapabilityGroup {
  readonly index: string;
  readonly domain: string;
  readonly items: readonly string[];
  readonly evidenceRepos: readonly { readonly label: string; readonly url: string }[];
}

export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    index: '01',
    domain: 'AI, ML & Computer Vision',
    items: [
      'ONNX Runtime inference pipelines',
      'NumPy ridge & logistic visual critics',
      'FFmpeg video assembly & QC gates',
      'Text summarization & heuristic scoring',
      'LLM API adapters with local fallbacks',
      'Probability, statistics & linear algebra',
    ],
    evidenceRepos: [
      { label: 'Anime-AI', url: 'https://github.com/learnerforge/Anime-AI' },
      { label: 'AI-GitHub-Repository-Analyzer', url: 'https://github.com/learnerforge/AI-GitHub-Repository-Analyzer' },
      { label: 'My-Github-GATE-2027', url: 'https://github.com/learnerforge/My-Github-GATE-2027' },
    ],
  },
  {
    index: '02',
    domain: 'Web, APIs & Full-Stack',
    items: [
      'TypeScript & modern JavaScript',
      'Astro (static) & React 18/19 + Vite',
      'FastAPI + Pydantic REST backends',
      'Flask + Socket.IO real-time servers',
      'Vercel serverless functions',
      'Semantic HTML5 & modular CSS',
    ],
    evidenceRepos: [
      { label: 'OPP-Track', url: 'https://github.com/learnerforge/OPP-Track' },
      { label: 'Roadmaps-generator', url: 'https://github.com/learnerforge/Roadmaps-generator' },
      { label: 'Remote_Mouse', url: 'https://github.com/learnerforge/Remote_Mouse' },
    ],
  },
  {
    index: '03',
    domain: 'Data Engineering & Storage',
    items: [
      'Multi-source Python scrapers',
      'Canonical JSON schemas & integrity gates',
      'PostgreSQL & SQLAlchemy 2.0 async',
      'Alembic schema migrations',
      'SQLite embedded catalogues',
      'Audit & regression pipelines',
    ],
    evidenceRepos: [
      { label: 'OPP-Track', url: 'https://github.com/learnerforge/OPP-Track' },
      { label: 'Roadmaps-generator', url: 'https://github.com/learnerforge/Roadmaps-generator' },
    ],
  },
  {
    index: '04',
    domain: 'Systems, Security & Tooling',
    items: [
      'Zero-dependency Python CLI automation',
      'C++17, Win32, GDI+, CMake & CTest',
      'Git safety, secret scanning & CodeQL',
      'Docker & Docker Compose',
      'GitHub Actions CI workflows',
      'Playwright / jsdom layout verification',
    ],
    evidenceRepos: [
      { label: 'push-to-github', url: 'https://github.com/learnerforge/push-to-github' },
      { label: 'Responsive-2D-character', url: 'https://github.com/learnerforge/Responsive-2D-character' },
      { label: 'CAMPUS_WEBSITE', url: 'https://github.com/learnerforge/CAMPUS_WEBSITE' },
    ],
  },
];
