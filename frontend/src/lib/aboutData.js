/** About page copy — edit here, not inside JSX. */

export const ABOUT_KPIS = [
  { b: '8+ years', span: 'full-stack delivery' },
  { b: 'Malmö', span: 'Sweden-based' },
  { b: 'Next.js + .NET', span: 'typed systems' },
];

export const FOUNDER = {
  initials: 'LK',
  name: 'Lotfar Kaes',
  role: 'Founder · Senior Full-Stack Engineer',
  location: 'Malmö, Sweden',
  focus: 'MVPs · Rescue · AI automation',
  bio: 'Full-stack developer with 8+ years building scalable platforms and business-critical systems. Strong backend foundations (C#/.NET, PHP/Laravel, Node.js) paired with modern, fast UIs (React, Next.js, Vue, TypeScript, Tailwind).',
  badges: [
    { label: 'Next.js', variant: 'cyan' },
    { label: 'React' },
    { label: 'TypeScript', variant: 'violet' },
    { label: 'C# / .NET', variant: 'emerald' },
    { label: 'Laravel', variant: 'coral' },
    { label: 'PostgreSQL' },
  ],
};

export const TEAM_MEMBERS = [
  {
    id: 'founder',
    initials: 'LK',
    avatarVariant: '',
    glow: 'c',
    name: 'Lotfar Kaes',
    role: 'Founder · Senior Full-Stack Engineer',
    bio: '8+ years of hands-on delivery across CRM, e-commerce, admin platforms, and modern SaaS products. Strong backend foundations with modern frontend craft.',
    badges: [
      { label: 'Next.js', variant: 'cyan' },
      { label: 'React' },
      { label: 'TypeScript', variant: 'violet' },
      { label: 'C# / .NET', variant: 'emerald' },
      { label: 'Laravel', variant: 'coral' },
      { label: 'Docker' },
    ],
    listItems: null,
    revealDelay: '.08s',
  },
  {
    id: 'partners',
    initials: '+',
    avatarVariant: 'av2',
    glow: 'v',
    name: 'Specialist partners',
    role: 'Design · DevOps · QA (as needed)',
    bio: 'When your project needs deeper focus in a specific area, we bring in specialists—while keeping architecture, code quality, and delivery owned by AlkaraTech.',
    badges: null,
    listItems: [
      'Clean UI systems + product UX',
      'Cloud hardening + observability',
      'Test plans + regression coverage',
    ],
    revealDelay: '.16s',
  },
];

export const MISSION_ITEMS = [
  {
    num: '01',
    title: 'Purpose-driven outcomes',
    body: 'Ship what creates value now: validate demand, capture revenue, remove manual work, or stabilise the product you already have.',
  },
  {
    num: '02',
    title: 'Industrialise prototypes',
    body: 'Turn fast prototypes into maintainable systems: better data model, stronger boundaries, tests where it matters, and a repeatable deploy pipeline.',
  },
  {
    num: '03',
    title: 'Practical AI automation',
    body: 'Integrate LLM APIs safely: guardrails, RAG on approved docs, monitoring, and human handoff so automation helps without increasing risk.',
  },
];

export const PRINCIPLE_CARDS = [
  {
    title: 'Purpose-driven delivery',
    body: 'Every build is tied to a business goal: validate demand, convert customers, reduce manual work, or stabilise an existing product.',
    items: ['Written scope before development', 'Fast feedback loops', 'Clear handover'],
    revealDelay: '.08s',
  },
  {
    title: 'Production first',
    body: 'We build MVPs that are ready to run: deploy pipeline, error handling, sane data model, and a structure that can grow.',
    items: ['CI/CD + repeatable deployments', 'Code review + refactoring', 'TDD where it matters'],
    revealDelay: '.16s',
  },
  {
    title: 'Practical AI',
    body: 'AI should reduce time and increase clarity—without adding chaos. We integrate LLM APIs, guardrails, and monitoring with real workflows.',
    items: ['LLM API integration', 'RAG on approved docs', 'Automation + handoff paths'],
    revealDelay: '.24s',
  },
];

export const VISION_ITEMS = [
  {
    title: 'Vision',
    body: 'To be the calm, senior engineering partner founders trust when they need speed without sacrificing long-term quality.',
    revealDelay: '.08s',
  },
  {
    title: 'Innovation',
    body: 'Modern stacks, typed systems, and AI where it fits—chosen for reliability, maintainability, and measurable outcomes.',
    revealDelay: '.16s',
  },
  {
    title: 'Impact',
    body: 'Clear delivery and clean ownership: your repo, your cloud, your domain, and a product your users actually enjoy using.',
    revealDelay: '.24s',
  },
];

export const CONTACT_TRUST = ['Written scope', 'Full IP ownership', 'Production-ready'];