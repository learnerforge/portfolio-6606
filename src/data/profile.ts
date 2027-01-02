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

export interface ExperienceRecord {
  readonly role: string;
  readonly organization: string;
  readonly mode: string;
  readonly period: string;
  readonly status: 'Completed' | 'In progress';
  readonly summary: string;
}

export interface ActivityRecord {
  readonly date: string;
  readonly title: string;
  readonly status: 'Completed' | 'Verified' | 'Selected' | 'Attended' | 'Participated' | 'Upcoming';
  readonly note: string;
}

export const EXPERIENCE: readonly ExperienceRecord[] = [
  {
    role: 'AI/ML Intern',
    organization: 'VRITTIFY AI',
    mode: 'Remote',
    period: '27 Sep 2026 – 27 Dec 2026',
    status: 'Completed',
    summary:
      'Completed a three-month AI/ML internship contributing to product development, research, and operations support in a collaborative team environment.',
  },
];

export const ACTIVITIES: readonly ActivityRecord[] = [
  {
    date: '18–29 Jan 2027',
    title: 'IIRS–ISRO Course 197 — Geodata Processing using Python and Machine Learning',
    status: 'Upcoming',
    note: 'Application approved for upcoming technical training.',
  },
  {
    date: '30 Dec 2026',
    title: 'Honeywell Future Skills Edge Program',
    status: 'Completed',
    note: 'Final submission approved and completion notification received.',
  },
  {
    date: '20 Dec 2026',
    title: 'Google Cloud Arcade Build-a-thon — Deploy Your AI Agent',
    status: 'Verified',
    note: 'AI Agent submission passed verification (7 Arcade points).',
  },
  {
    date: '13 Nov 2026',
    title: 'Social Winter of Code (SWOC)',
    status: 'Selected',
    note: 'Selected as an open-source program contributor.',
  },
  {
    date: '25 Oct 2026',
    title: "Hacktoberfest Hack Day Hyderabad × Kramer's Community",
    status: 'Attended',
    note: 'Participated in the Hyderabad technical community event.',
  },
  {
    date: '21–24 Aug 2026',
    title: 'ISRO Bharatiya Antariksh Hackathon 2026',
    status: 'Participated',
    note: 'Participant certificate issued.',
  },
  {
    date: '21 Oct 2024',
    title: 'TCS iON — Introduction to Soft Skills, Batch 04',
    status: 'Completed',
    note: 'Course completion confirmed.',
  },
];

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
