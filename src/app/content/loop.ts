export type LineKind = 'heading' | 'context' | 'add' | 'remove' | 'ok' | 'note';

export type ArtefactLine = {kind: LineKind; text: string};

export type Stage = {
  id: 'plan' | 'build' | 'review' | 'ship';
  /** Verb used in the hero headline: "I ___ with agents in the loop." */
  verb: string;
  name: string;
  /** One-line state shown in the centre of the hero ring. */
  status: string;
  title: string;
  body: string;
  /** Illustrative artefact shown in the workbench window. */
  file: string;
  agent: string;
  /** Logo shown beside the agent status, when a named agent does the work. */
  agentMark?: 'claude' | 'clawd' | 'openai' | 'gemini';
  lines: ArtefactLine[];
};

/**
 * The engineering loop, in order. The artefacts are illustrations of the
 * kind of work each stage produces. They are not production code.
 */
export const stages: Stage[] = [
  {
    id: 'plan',
    verb: 'plan',
    name: 'Plan',
    status: 'Scope agreed',
    title: 'Agree the spec before the code',
    body: 'Every feature starts as a written design spec and an implementation plan, drafted with Claude and committed next to the code. Scope, constraints and the tests that prove it works are settled before anything gets built.',
    file: 'spec.md',
    agent: 'Planning with Claude',
    agentMark: 'claude',
    lines: [
      {kind: 'heading', text: '# Cache the CRM contact sync'},
      {kind: 'context', text: 'Goal: no duplicate CRM writes on retry'},
      {kind: 'context', text: 'Constraints: idempotent, typed, observable'},
      {kind: 'heading', text: '## Tasks'},
      {kind: 'ok', text: '[x] Agree scope with the agent'},
      {kind: 'ok', text: '[x] Write the failing tests first'},
      {kind: 'note', text: '[ ] Implement in small steps'},
      {kind: 'note', text: '[ ] Review, evals, deploy'},
    ],
  },
  {
    id: 'build',
    verb: 'build',
    name: 'Build',
    status: 'Diff written',
    title: 'Agents write the first pass',
    body: 'Coding agents such as Claude Code write the change in parallel git worktrees, each with its own isolated stack. Local hooks run the same gates as CI before anything is pushed. I stay on architecture, data models and the places where a wrong guess is expensive.',
    file: 'sync-contact.ts',
    agent: 'Claude Code writing',
    agentMark: 'clawd',
    lines: [
      {kind: 'context', text: 'export async function syncContact(id: string) {'},
      {kind: 'remove', text: '-  const contact = await crm.fetch(id);'},
      {kind: 'add', text: '+  const contact = await cache.wrap(key(id), () =>'},
      {kind: 'add', text: '+    retry(() => crm.fetch(id), { attempts: 3 }),'},
      {kind: 'add', text: '+  );'},
      {kind: 'context', text: '   return upsert(contact);'},
      {kind: 'context', text: '}'},
      {kind: 'ok', text: 'tests passing'},
    ],
  },
  {
    id: 'review',
    verb: 'review',
    name: 'Review',
    status: 'Checks passed',
    title: 'Nothing merges on the agent’s word',
    body: 'Claude reviews every pull request automatically against a written review playbook, with a separate security pass. Types, tests and API contract checks run alongside it, and a human approves before it merges.',
    file: 'Pull request',
    agent: 'Claude reviewing the pull request',
    agentMark: 'claude',
    lines: [
      {kind: 'heading', text: 'Review agent'},
      {
        kind: 'note',
        text: 'retry() also repeats 4xx errors. Retry only on 5xx and timeouts.',
      },
      {kind: 'heading', text: 'Juan'},
      {
        kind: 'note',
        text: 'Agreed. And key the cache by workspace, not only by contact.',
      },
      {kind: 'ok', text: '✓ types    ✓ tests    ✓ API contract'},
      {kind: 'ok', text: '✓ approved by a human'},
    ],
  },
  {
    id: 'ship',
    verb: 'ship',
    name: 'Ship',
    status: 'Live',
    title: 'Deploy, watch, feed it back',
    body: 'CI builds the containers and deploys them to AWS, and the mobile pipeline ships an over-the-air update or a store build. Traces, error reports and evals watch it in production, and what they show goes into the next plan.',
    file: 'Deploy',
    agent: 'Deploying',
    lines: [
      {kind: 'context', text: 'build      done'},
      {kind: 'context', text: 'migrate    done'},
      {kind: 'context', text: 'deploy     production'},
      {kind: 'ok', text: 'health     passing'},
      {kind: 'ok', text: 'evals      no regression'},
      {kind: 'note', text: 'traces     latency steady, errors flat'},
      {kind: 'heading', text: 'Next: fold what we saw back into the spec'},
    ],
  },
];

export type Agent = {
  name: string;
  maker: string;
  mark: 'claude' | 'clawd' | 'openai' | 'gemini';
};

/** The coding agents and models that take part in the loop. */
export const agents: Agent[] = [
  {name: 'Claude Code', maker: 'Anthropic', mark: 'clawd'},
  {name: 'Claude', maker: 'Anthropic', mark: 'claude'},
  {name: 'Codex', maker: 'OpenAI', mark: 'openai'},
  {name: 'Gemini', maker: 'Google', mark: 'gemini'},
];
