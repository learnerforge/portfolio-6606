export interface ProfileLink {
  readonly label: string;
  readonly href: string;
  readonly note: string;
}

export interface EngineeringPrinciple {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export const PROFILE = {
  name: 'Ganesh Bakkera',
  handle: 'learnerforge',
  tagline: 'AI/ML student · Software & data systems · Practical engineering',
  location: 'Hyderabad, India',
  education:
    'B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at MGIT, Hyderabad.',
  approach:
    'I build useful software around real problems — from AI/ML experiments and data pipelines to developer tools and automation. My approach is to understand the problem, validate assumptions, measure results, and make systems reliable.',
  principles: [
    {
      index: '01',
      title: 'Useful over flashy',
      description: 'Solve a real problem before adding complexity.',
    },
    {
      index: '02',
      title: 'Reliable by design',
      description: 'Validate inputs, handle failures, and make behaviour observable.',
    },
    {
      index: '03',
      title: 'Evidence over assumptions',
      description: 'Test, measure, and document results.',
    },
  ] as readonly EngineeringPrinciple[],
  focus: [
    'Strengthening probability, statistics, and machine-learning foundations.',
    'Building reliable AI/ML and data-driven systems.',
    'Improving software architecture, testing, reproducibility, and developer tooling.',
  ] as readonly string[],
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/learnerforge',
      note: 'Public repositories and commit history',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ganesh-bakkera-898a0331b',
      note: 'Professional profile',
    },
    {
      label: 'Profile Showcase',
      href: 'https://learnerforge.github.io/learnerforge/',
      note: 'Existing GitHub Pages profile showcase',
    },
  ] as readonly ProfileLink[],
} as const;
