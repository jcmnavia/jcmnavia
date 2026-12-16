export type Job = {
  id: string;
  company: string;
  /** Short clarifier shown beside the company name. */
  note?: string;
  role: string;
  dates: string;
  current?: boolean;
  points: string[];
  tags: string[];
  /** Path under /public to the company logo, when one exists. */
  logo?: string;
};

const jobs: Job[] = [
  {
    id: 'ciarem',
    company: 'Ciarem AI',
    note: 'A Treble.ai company',
    role: 'Co-founder engineer',
    dates: 'Present',
    current: true,
    points: [
      'Co-founding engineer of Ciarem AI, a Treble.ai subcompany building an omnichannel agentic chat platform, working across both teams at once.',
      'Work across the whole product: a Python and FastAPI backend, a Next.js web app, an Expo mobile app and the AI agents behind them.',
      'Build the agent layer with LangGraph, Pydantic AI and MCP, with retrieval on pgvector and every run traced and evaluated.',
      'Run the engineering loop with AI in it: written specs and plans, coding agents in parallel worktrees, and an automated Claude review on every pull request before a human approves.',
      'Ship the mobile app to the App Store and Google Play from CI, choosing between an over-the-air update and a new store build per change.',
      'Built CRM integrations, n8n community nodes and Zapier integrations so customers can connect the product to the tools they already use.',
    ],
    tags: [
      'FastAPI',
      'Next.js 16',
      'Expo',
      'LangGraph',
      'Pydantic AI',
      'MCP',
      'PostgreSQL',
      'AWS',
      'n8n',
      'Zapier',
    ],
  },
  {
    id: 'treble',
    company: 'Treble.ai',
    role: 'Software Engineer',
    dates: 'January 2025 to present',
    current: true,
    points: [
      'Lead development of core features for a WhatsApp-first customer engagement product with CRM integrations, improving reliability and user experience with a strong focus on adoption and retention.',
      'Enhanced CRM syncs and message workflows with caching and robust error handling, reducing integration failures and production incidents.',
      'Partner with product and design to ship quickly while keeping quality high through code reviews, automated tests and architecture alignment.',
    ],
    tags: ['WhatsApp Business API', 'Meta APIs', 'HubSpot', 'React', 'Node.js'],
    logo: '/logos/treble.png',
  },
  {
    id: 'headcount365',
    company: 'Headcount365',
    role: 'Senior Full Stack Developer',
    dates: 'March 2023 to December 2024',
    points: [
      'Owned end-to-end delivery of high-impact front-end features on a workforce analytics platform in React, with collaborative backend work in Django.',
      'Introduced structured planning, estimations, retrospectives and technical standards to make the team more predictable.',
      'Built and maintained UI components in Storybook, improving consistency and speeding up feature development.',
      'Worked closely with backend engineers on the performance and resilience of shared services.',
    ],
    tags: ['React', 'Django', 'Storybook'],
    logo: '/logos/headcount365.png',
  },
  {
    id: 'redvalley-2',
    company: 'Red Valley',
    role: 'Mid Senior Full Stack Developer',
    dates: 'February 2022 to July 2023',
    points: [
      'Delivered React Native applications with maps and in-app purchase flows to iOS and Android.',
      'Built backend APIs in Nest.js and maintained React features across web projects.',
      'Increased code reuse and UI consistency through component-oriented development.',
    ],
    tags: ['React Native', 'Nest.js', 'In-app purchases'],
    logo: '/logos/redvalley.png',
  },
  {
    id: 'huge',
    company: 'Huge Inc',
    role: 'Mid Senior Front-end Developer',
    dates: 'August 2021 to February 2022',
    points: [
      'Built a design-system-ready UI component library with Rollup and emotion for a complex internal SSR application.',
      'Implemented responsive, accessible UI components used across multiple product pages.',
    ],
    tags: ['Design systems', 'Rollup', 'Accessibility'],
    logo: '/logos/huge.png',
  },
  {
    id: 'redvalley-1',
    company: 'Red Valley',
    role: 'Junior Full Stack Developer',
    dates: 'May 2020 to August 2021',
    points: [
      'Implemented server-side APIs with Nest.js (Fastify and Express) and delivered multiple React applications.',
      'Created SEO-optimized landing pages with Gatsby, improving organic traffic and lead generation.',
      'Deployed services to AWS with Terraform, Docker and CI workflows.',
    ],
    tags: ['Nest.js', 'AWS', 'Terraform', 'Docker'],
    logo: '/logos/redvalley.png',
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Junior Full Stack Developer',
    dates: 'May 2018 to May 2020',
    points: [
      'Built front ends with Ionic and Angular, integrated with Django REST APIs.',
      'Developed a React and GraphQL web app for payment projection and reporting, containerized with Docker.',
    ],
    tags: ['Angular', 'Django', 'GraphQL'],
  },
];

export default jobs;
