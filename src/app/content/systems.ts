export type Layer = {
  id: string;
  /** Short name shown on the pipeline node. */
  name: string;
  side: 'Frontend' | 'Backend' | 'AI';
  title: string;
  body: string;
  tools: string[];
};

/**
 * The layers of an AI product, in the order a request travels through
 * them. Tools come from the résumé and the previous AI section.
 */
export const layers: Layer[] = [
  {
    id: 'interface',
    name: 'Interface',
    side: 'Frontend',
    title: 'AI interfaces people can trust',
    body: 'Chat, streaming responses and agent screens that show their steps, let people edit the output and say clearly when something failed.',
    tools: [
      'React 19',
      'Next.js 16',
      'React Native',
      'Tailwind CSS',
      'shadcn/ui',
      'TanStack Query',
    ],
  },
  {
    id: 'api',
    name: 'API',
    side: 'Backend',
    title: 'Backends that survive long-running work',
    body: 'Typed APIs, webhooks, queues and realtime services with caching, retries and row-level security, so slow model calls and third-party outages do not become incidents.',
    tools: [
      'Python',
      'FastAPI',
      'SQLModel',
      'PostgreSQL',
      'Redis',
      'Node.js',
      'Nest.js',
      'OpenAPI',
    ],
  },
  {
    id: 'agents',
    name: 'Agents',
    side: 'AI',
    title: 'Agents and multi-step workflows',
    body: 'Tool-calling agents and durable multi-step workflows in production, on Anthropic and OpenAI models, exposed to other tools over MCP.',
    tools: [
      'LangGraph',
      'Pydantic AI',
      'MCP',
      'Claude SDK',
      'OpenAI SDK',
      'LangChain',
    ],
  },
  {
    id: 'retrieval',
    name: 'Retrieval',
    side: 'AI',
    title: 'Answers grounded in real data',
    body: 'RAG pipelines that pull the right context from a customer’s own data before the model answers.',
    tools: ['RAG', 'pgvector', 'PostgreSQL'],
  },
  {
    id: 'evals',
    name: 'Evals',
    side: 'AI',
    title: 'Evals and traces decide what ships',
    body: 'Evals gate a change before release. Traces show what the agent actually did after it.',
    tools: ['Evals', 'Langfuse', 'OpenTelemetry', 'Sentry'],
  },
];

export type StackGroup = {name: string; items: string[]};

export const stack: StackGroup[] = [
  {
    name: 'Frontend',
    items: [
      'TypeScript',
      'React 19',
      'Next.js 16',
      'Tailwind CSS',
      'shadcn/ui',
      'TanStack Query',
      'Redux',
      'Storybook',
    ],
  },
  {
    name: 'Mobile',
    items: [
      'React Native',
      'Expo',
      'Expo Router',
      'EAS Build and Submit',
      'Over-the-air updates',
      'Reanimated',
      'NativeWind',
      'WebRTC',
    ],
  },
  {
    name: 'Backend',
    items: [
      'Python',
      'FastAPI',
      'SQLModel',
      'Node.js',
      'Nest.js',
      'Django',
      'GraphQL',
      'PostgreSQL',
      'Redis',
      'MongoDB',
    ],
  },
  {
    name: 'Cloud and DevOps',
    items: [
      'AWS',
      'ECS Fargate',
      'Aurora Serverless',
      'Docker',
      'Terraform',
      'GitHub Actions',
      'OpenTelemetry',
      'Sentry',
      'Vercel',
    ],
  },
  {
    name: 'AI',
    items: [
      'Claude Code',
      'Claude SDK',
      'OpenAI SDK',
      'LangGraph',
      'Pydantic AI',
      'MCP',
      'pgvector',
      'Langfuse',
      'RAG',
      'Evals',
    ],
  },
];

export type Platform = {
  name: string;
  mark: 'n8n' | 'zapier';
  title: string;
  body: string;
};

export const meta = {
  title: 'Meta certified developer',
  body: 'Certified by Meta for technical implementation on the WhatsApp Business Platform, and building on the WhatsApp, Instagram and Messenger APIs.',
  badge: '/images/meta-whatsapp-certified.png',
  credential: 'Meta Certified WhatsApp for Business Technical Implementation',
  verifyUrl:
    'https://www.credly.com/badges/d61d4e68-d928-4761-a248-04fe8cda67fe/public_url',
  badgeAlt:
    'Meta Certified Skill badge: WhatsApp for Business Technical Implementation',
  apis: [
    {name: 'WhatsApp Business API', mark: 'whatsapp'},
    {name: 'Instagram API', mark: 'instagram'},
    {name: 'Messenger API', mark: 'messenger'},
  ],
} as const;

/** A certification being prepared for. It has not been earned yet. */
export const inProgress = {
  issuer: 'Anthropic',
  title: 'Claude Certified Architect',
  level: 'Foundations',
  status: 'In progress',
  body: 'Studying for Anthropic’s Claude Certified Architect exam, Foundations level. Not earned yet.',
  badge: '/images/claude-certified-architect-foundations.png',
  badgeAlt:
    'Claude Certified Architect, Foundations badge. In progress, not yet earned.',
} as const;

export const platforms: Platform[] = [
  {
    name: 'n8n',
    mark: 'n8n',
    title: 'Community nodes',
    body: 'Built n8n community nodes at Ciarem AI, so teams can drop the product into their own automations.',
  },
  {
    name: 'Zapier',
    mark: 'zapier',
    title: 'Integrations',
    body: 'Built the Zapier integrations at Ciarem AI that connect the product to the rest of a customer’s tools.',
  },
];
