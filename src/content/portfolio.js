/* ---------------------------------------------------------------------------
   Single source of truth.
   Rule for this file: every number below is one that appears in a repository,
   a README, or a shipped interface. If a figure can't be backed up, it is left
   out rather than rounded up.
   --------------------------------------------------------------------------- */

export const site = {
  name: 'Ganesh Bakkera',
  first: 'Ganesh',
  last: 'Bakkera',
  monogram: 'GB',
  role: 'AI / ML engineer',
  location: 'Hyderabad, India',
  timezone: 'Asia/Kolkata',
  email: 'bakkeraganesh@gmail.com',
  availability: 'Open to AI/ML internships and research collaborations',
  current: {
    role: 'Research Intern',
    company: 'BrightPitch',
    period: 'Oct 2024 — present',
    focus: 'agent memory, tool use, and agentic workflows',
  },
  links: {
    github: 'https://github.com/learnerforge',
    githubHandle: 'learnerforge',
    linkedin: 'https://www.linkedin.com/in/ganesh-bakkera-898a0331b',
    linkedinHandle: 'ganesh-bakkera-898a0331b',
  },
  elsewhere: [
    { label: 'LeetCode', href: 'https://leetcode.com/u/thinker_246606/' },
    { label: 'CodeChef', href: 'https://www.codechef.com/users/ganesh_122006' },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/bakkeraganesh' },
    { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/profile/bakkerarbgl' },
  ],
}

export const hero = {
  kicker: 'AI / ML engineer — Hyderabad, India',
  headline: ['I build AI products', 'and the systems underneath'],
  intro:
    'Computer science student at MGIT and research intern at BrightPitch. I work on agent memory and tool use, and build the parts that keep an AI feature alive outside a demo: schemas, retrieval, evaluation, and error states.',
  primary: { label: 'Read the case studies', href: '#work' },
  secondary: { label: 'Email me', href: 'mailto:bakkeraganesh@gmail.com' },
  figures: [
    { value: '87', label: 'roadmaps imported', href: '#case-pathforge-ai' },
    { value: '9,444', label: 'topics in the graph', href: '#case-pathforge-ai' },
    { value: '9', label: 'audit dimensions', href: '#case-repo-analyzer' },
    { value: '29', label: 'open-source components', href: '#case-js-components' },
  ],
}

/* Case studies follow the same shape so the reading experience is consistent:
   context -> what was built -> one decision -> outcome -> architecture. */
export const projects = [
  {
    id: 'pathforge-ai',
    index: '01',
    title: 'PathForge AI',
    tagline: 'An AI-guided roadmap generator for people who bounce off tutorial lists.',
    listNote: '87 roadmaps, 9,444 topics, AI explanations and study plans.',
    status: 'Flagship',
    stack: ['FastAPI', 'PostgreSQL 16', 'async SQLAlchemy', 'React 18', 'Zustand', 'ReactFlow', 'Docker'],
    repo: 'https://github.com/learnerforge/Roadmaps-generator',
    context:
      'Roadmaps are useful until you are forty nodes in and cannot tell what to do next. PathForge imports 87 real roadmaps from roadmap.sh, renders every topic as an interactive graph, and adds explanations, quizzes, and a weekly plan on top.',
    role: 'Solo build — data import, API, interface, containerised deployment.',
    built: [
      'An importer that normalises roadmap.sh data into 9,444 topics in PostgreSQL.',
      'Async FastAPI endpoints and SQLAlchemy models for graphs, topics, and progress.',
      'A ReactFlow canvas with staged loading and caching so large roadmaps stay usable.',
      'AI explanations, quizzes, and weekly study plans behind authenticated access.',
      'A Dockerised setup with JWT and OAuth sign-in.',
    ],
    decision: {
      title: 'Load a roadmap at a time, not all 9,444 topics',
      body: 'Handing every node to ReactFlow at once makes the canvas fight the browser. The importer stages topics in Postgres and the client requests one roadmap at a time, caching what it has already seen. The graph keeps its full shape without holding the entire dataset in memory.',
    },
    outcomes: [
      { value: '87', label: 'roadmaps normalised' },
      { value: '9,444', label: 'topics imported' },
      { value: '3', label: 'AI surfaces: explain, quiz, plan' },
    ],
    architectureGraph: {
      nodes: [
        { id: 'roadmap-source', label: 'Roadmap.sh', tech: '87 source roadmaps', x: 64, y: 62 },
        { id: 'importer', label: 'Importer', tech: 'Normalise and stage topics', x: 220, y: 62 },
        { id: 'postgres', label: 'PostgreSQL', tech: '9,444 topic records', x: 376, y: 62 },
        { id: 'api', label: 'FastAPI', tech: 'Async graph and progress APIs', x: 532, y: 62 },
        { id: 'reactflow', label: 'ReactFlow', tech: 'Roadmap canvas and progress UI', x: 688, y: 62 },
        { id: 'ai-services', label: 'AI services', tech: 'Explanations, quizzes, weekly plans', x: 532, y: 166 },
      ],
      edges: [
        { from: 'roadmap-source', to: 'importer' },
        { from: 'importer', to: 'postgres' },
        { from: 'postgres', to: 'api' },
        { from: 'api', to: 'reactflow' },
        { from: 'api', to: 'ai-services' },
      ],
    },
    architecture: [
      { label: 'Client', tech: 'React 18 · Zustand · ReactFlow' },
      { label: 'API', tech: 'FastAPI · async SQLAlchemy · JWT/OAuth' },
      { label: 'Data', tech: 'PostgreSQL 16' },
      { label: 'AI layer', tech: 'LLM explanations, quizzes, weekly plans' },
      { label: 'Deploy', tech: 'Docker' },
    ],
  },
  {
    id: 'repo-analyzer',
    index: '02',
    title: 'Repository Analyzer',
    tagline: 'Nine-dimension GitHub audits in under thirty seconds.',
    listNote: 'Deterministic NLP first, reinforcement learning second.',
    status: 'Open source',
    stack: ['FastAPI', 'httpx', 'spaCy', 'TextRank', 'TF-IDF', 'Q-Learning'],
    repo: 'https://github.com/learnerforge/AI-GitHub-Repository-Analyzer',
    context:
      'Pasting a GitHub URL usually gets you a vibe check. This service fetches the repository, reads what is actually there, and returns a scored audit across nine dimensions in under thirty seconds.',
    role: 'Solo build — crawler, scoring engine, API, tuning loop.',
    built: [
      'A FastAPI service that fetches repository metadata and file trees with httpx.',
      'Documentation and structure analysis with spaCy, TextRank, and TF-IDF.',
      'Nine scoring dimensions, each returning evidence rather than a bare score.',
      'A Q-learning tuner that adjusts dimension weights from scored outcomes.',
    ],
    decision: {
      title: 'Score offline first, learn second',
      body: 'An audit that depends on a paid model call is slower, costs money per request, and fails when the provider does. The scoring pass is deterministic NLP; the reinforcement-learning layer only tunes weights afterwards. The report is reproducible, and the whole thing works without an API key.',
    },
    outcomes: [
      { value: '9', label: 'audit dimensions' },
      { value: '<30s', label: 'per repository' },
      { value: '0', label: 'model calls required' },
    ],
    architecture: [
      { label: 'Input', tech: 'GitHub URL via httpx' },
      { label: 'API', tech: 'FastAPI request pipeline' },
      { label: 'Analysis', tech: 'spaCy · TextRank · TF-IDF' },
      { label: 'Tuning', tech: 'Q-learning weight update' },
      { label: 'Output', tech: 'Nine-dimension report' },
    ],
  },
  {
    id: 'remote-mouse',
    index: '03',
    title: 'Remote Mouse',
    tagline: 'Your phone is a better trackpad than your trackpad.',
    listNote: 'Zero installs on the phone. One URL, then a real wireless mouse.',
    status: 'In daily use',
    stack: ['Flask', 'Socket.IO', 'PyAutoGUI', 'pynput', 'Cloudflare Tunnel'],
    repo: 'https://github.com/learnerforge/Remote_Mouse',
    context:
      'Turn a phone into a wireless mouse and media remote without installing anything on the phone. The laptop runs the server; the phone opens a URL. It is used daily, so it has to survive reconnects and browser quirks rather than just demo well.',
    role: 'Solo build — server, input layer, networking, CI.',
    built: [
      'A Flask and Socket.IO server that translates pointer events into desktop input.',
      'PyAutoGUI and pynput bindings for movement, clicks, scrolling, and media keys.',
      'A mobile-first control surface served straight from the laptop.',
      'A Cloudflare Tunnel setup so the phone can connect over HTTPS from another network.',
      'Daily CI security audits on the repository.',
    ],
    decision: {
      title: 'Put the whole app on the laptop',
      body: 'A native phone app means an install, a store review, and a second codebase for a tool used in short bursts. Serving the controller from the laptop keeps the phone as a thin browser client: one URL, no permissions prompts, and updates land the moment the server restarts.',
    },
    outcomes: [
      { value: '0', label: 'phone-side installs' },
      { value: '1', label: 'URL to connect' },
      { value: 'Daily', label: 'CI security audits' },
    ],
    architecture: [
      { label: 'Client', tech: 'Mobile browser · touch and media controls' },
      { label: 'Transport', tech: 'Socket.IO over HTTPS' },
      { label: 'Server', tech: 'Flask on the laptop' },
      { label: 'Input', tech: 'PyAutoGUI · pynput' },
      { label: 'Access', tech: 'Cloudflare Tunnel' },
    ],
  },
  {
    id: 'js-components',
    index: '04',
    title: 'JS Components',
    tagline: 'A 3D component library that ships as code, not asset packs.',
    listNote: '29 hand-built WebGL components — shaders, particle scenes, model viewers.',
    status: 'MIT licensed',
    stack: ['JavaScript', 'Three.js', 'WebGL', 'GLSL'],
    repo: 'https://github.com/learnerforge/JS_Components',
    context:
      'A production-grade, open-source set of 3D web components: animated heroes, GLSL shaders, particle systems, scroll-driven scenes, and model viewers. Twenty-nine pieces, built to be taken apart.',
    role: 'Solo build — component design, shaders, documentation.',
    built: [
      '29 standalone components covering heroes, particles, shaders, and viewers.',
      'Procedural scenes generated from geometry and shaders instead of heavyweight assets.',
      'Scroll and pointer interactions written per component.',
      'MIT-licensed source with usage notes for each piece.',
    ],
    decision: {
      title: 'Generate the visuals, do not download them',
      body: 'A 3D hero loses its advantage if it arrives with a 12 MB model and three textures. These scenes are built from geometry, particles, and shaders, so the library stays portable and every effect is editable source rather than a binary asset.',
    },
    outcomes: [
      { value: '29', label: 'components' },
      { value: '1', label: 'dependency: Three.js' },
      { value: 'MIT', label: 'licence' },
    ],
    architecture: [
      { label: 'Runtime', tech: 'Vanilla JavaScript' },
      { label: 'Render', tech: 'Three.js · WebGL' },
      { label: 'Effects', tech: 'Hand-written GLSL' },
      { label: 'Assets', tech: 'Procedural geometry only' },
    ],
  },
  {
    id: 'push-to-github',
    index: '05',
    title: 'push-to-github',
    tagline: 'A repository cleanup tool with a conscience.',
    listNote: 'Discovers, scans, commits, pushes — with safety gates and a report.',
    status: 'Tooling',
    stack: ['Python', 'Git CLI', 'Automation'],
    repo: 'https://github.com/learnerforge/push-to-github',
    context:
      'A laptop accumulates repositories that are half-committed and half-pushed. This CLI finds them, checks what is safe to publish, and runs the whole loop — scan, commit, push, verify — without silently doing something you will regret.',
    role: 'Solo build — discovery, safety checks, reporting.',
    built: [
      'Repository discovery across a local machine.',
      'Secret and hygiene checks before anything is staged.',
      'Commit, push, and post-push verification in one pass.',
      'An HTML activity report for auditing what changed.',
    ],
    decision: {
      title: 'Stop before the irreversible step',
      body: 'Most automation scripts optimise for completing the run. This one is designed to stop: a failed check halts the pipeline before a commit is created, and each push is verified afterwards. Recovering from a bad push costs far more than a run that refuses to continue.',
    },
    outcomes: [
      { value: 'Gated', label: 'before every commit' },
      { value: 'Verified', label: 'after every push' },
      { value: 'HTML', label: 'activity report' },
    ],
    architecture: [
      { label: 'Discovery', tech: 'Local filesystem scan' },
      { label: 'Checks', tech: 'Secret and hygiene gates' },
      { label: 'Action', tech: 'git CLI' },
      { label: 'Verification', tech: 'Post-push state check' },
      { label: 'Report', tech: 'Static HTML' },
    ],
  },
  {
    id: 'nexasite',
    index: '06',
    title: 'NexaSite',
    tagline: 'A landing-page template that does not look like a template.',
    listNote: 'React 19, three theme modes, accessible forms.',
    status: 'Template',
    stack: ['React 19', 'Vite', 'Tailwind CSS v4', 'AOS'],
    repo: 'https://github.com/learnerforge/NexaSite',
    context:
      'A responsive business landing page built as a starting point for freelancers and small teams: three theme modes, scroll interactions, and a form that holds up for keyboard and screen-reader users.',
    role: 'Solo build — layout, theming, form accessibility.',
    built: [
      'A responsive page structure with three switchable theme modes.',
      'Scroll-triggered section reveals via AOS.',
      'Validated, labelled form fields with visible state changes.',
    ],
    decision: {
      title: 'Theme with custom properties, not duplicate styles',
      body: 'Three themes are three sets of tokens on one component tree. Nothing is forked per mode, so a layout fix lands everywhere at once and the bundle does not carry three copies of the same CSS.',
    },
    outcomes: [
      { value: '3', label: 'theme modes' },
      { value: '1', label: 'component tree' },
      { value: 'WCAG', label: 'labelled form controls' },
    ],
    architecture: [
      { label: 'Build', tech: 'Vite' },
      { label: 'UI', tech: 'React 19 · Tailwind CSS v4' },
      { label: 'Motion', tech: 'AOS scroll reveals' },
      { label: 'Output', tech: 'Static bundle' },
    ],
  },
]

/* The judgement section. Every row is a decision made in this repository. */
export const approach = [
  {
    choice: 'React and Vite, built to static files',
    over: 'Next.js, a CMS, or a database',
    why: 'This is one page of writing and six case studies. A server runtime would add deployment surface and nothing a reader can see.',
  },
  {
    choice: 'Hand-written CSS with design tokens',
    over: 'shadcn/ui, Tailwind utilities, or a template',
    why: 'A component library would pick the spacing scale, the radii, and the type ramp for me. The whole system here is about forty custom properties.',
  },
  {
    choice: 'The native <dialog> element',
    over: 'A modal package',
    why: 'Focus handling, Escape, inert background content, and ::backdrop are already in the browser. A dependency would only re-implement them.',
  },
  {
    choice: 'CSS scroll-driven reveals',
    over: 'Motion or GSAP for this page',
    why: 'Section entrances run off the main thread, and browsers without support simply show the content. Motion stays out of the bundle.',
  },
  {
    choice: 'Self-hosted Fraunces, Geist, and Geist Mono',
    over: 'the Google Fonts CDN',
    why: 'Three OFL-licensed families, subset to Latin, served from the same origin. No third-party request and no font blocking the first paint.',
  },
  {
    choice: 'No WebGL, parallax, or custom cursor',
    over: 'A Three.js hero and scroll effects',
    why: 'The work is the visual. A 3D scene would be the heaviest thing on the page and the least informative.',
  },
]

export const about = {
  paragraphs: [
    'I am Ganesh, a computer science student at Mahatma Gandhi Institute of Technology in Hyderabad, specialising in AI and machine learning. Since October 2024 I have been a research intern at BrightPitch, working on agent memory, tool use, and agentic workflows.',
    'Most of what I enjoy sits between the model and the user: database schemas, retrieval, retries, evaluation, and the error state nobody demos. I would rather ship one service with a clear README than five prototypes that only run on my laptop.',
  ],
  aside: {
    note: 'I keep a folder of pure-CSS drawings from before I could afford a GPU. It is still the fastest way I know to explain what a layout engine actually does.',
  },
  education: {
    degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
    institution: 'Mahatma Gandhi Institute of Technology, Hyderabad',
    period: '2024 — 2028',
  },
  certifications: [
    'AWS Cloud Foundations',
    'Oracle Cloud Infrastructure',
    'NPTEL — Programming & Data Science',
    'Cisco — Cybersecurity Essentials',
  ],
  capabilities: [
    {
      area: 'AI & ML',
      items: ['LLM integration', 'Prompt engineering', 'spaCy', 'TextRank', 'scikit-learn', 'Q-learning', 'Agentic workflows', 'CopilotKit'],
    },
    {
      area: 'Backend',
      items: ['Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'REST', 'WebSockets'],
    },
    {
      area: 'Frontend',
      items: ['React', 'JavaScript', 'TypeScript', 'Vite', 'CSS architecture', 'WebGL / GLSL'],
    },
    {
      area: 'Operations',
      items: ['Docker', 'Git & GitHub', 'CI/CD', 'Linux', 'Cloudflare Tunnel', 'Vercel'],
    },
  ],
}

export const contact = {
  heading: 'If the problem is hard, I would like to hear about it.',
  body: 'I am open to AI and ML internships, research collaborations, and open-source work where the outcome is a running system, not a slide deck.',
  actions: {
    email: 'bakkeraganesh@gmail.com',
    subject: 'Hello Ganesh',
  },
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
