/** Portfolio grid cards + modal detail (from index.html + js/main.js CASES). */

export const PORTFOLIO_CARDS = [
  {
    id: 'p1',
    badge: 'B2B SaaS',
    badgeVariant: '',
    url: 'leadforge.io',
    glow: 'c',
    title: 'Example: B2B Lead Intelligence',
    description:
      'A SaaS concept for sales teams that combines lead research, AI-assisted enrichment, usage tracking, and a clear scoring dashboard.',
    badges: [
      { label: 'Next.js', variant: 'cyan' },
      { label: 'TypeScript' },
      { label: 'Stripe', variant: 'emerald' },
    ],
    stats: [
      { b: 'Multi-tenant', span: 'account structure' },
      { b: 'Usage based', span: 'billing option' },
      { b: 'Live', span: 'lead dashboard' },
    ],
    preview: {
      rows: [['t', 'w40 hi']],
      blocks: ['w100', 'w60'],
      stats: [
        { b: 'AI', span: 'ENRICHMENT' },
        { b: 'CRM', span: 'WORKFLOW' },
        { b: 'SAAS', span: 'BILLING' },
      ],
    },
  },
  {
    id: 'p2',
    badge: 'HealthTech',
    badgeVariant: 'v',
    url: 'clinicsuite.app',
    glow: 'v',
    revealDelay: '.1s',
    title: 'Example: Practice Management',
    description:
      'A healthcare operations concept with appointment booking, a secure patient portal, staff tools, and a staged legacy migration.',
    badges: [{ label: 'C# .NET', variant: 'violet' }, { label: 'React' }, { label: 'SQL Server' }],
    stats: [
      { b: 'Phased', span: 'migration plan' },
      { b: 'Secure', span: 'role access' },
      { b: 'Modern', span: 'typed stack' },
    ],
    preview: {
      rows: [['t hi', 'w40'], ['w60', 'w40 hi']],
      stats: [
        { b: 'BOOK', span: 'APPOINTMENTS' },
        { b: 'PORTAL', span: 'PATIENT ACCESS' },
        { b: 'API', span: 'INTEGRATIONS' },
      ],
    },
  },
  {
    id: 'p3',
    badge: 'AI Wrapper',
    badgeVariant: 'o',
    url: 'copilotdesk.ai',
    glow: 'o',
    revealDelay: '.2s',
    title: 'Example: AI Support Assistant',
    description:
      'An AI assistant concept trained on approved company documents, with meeting booking, CRM notes, and a clear handoff to a person.',
    badges: [
      { label: 'Next.js', variant: 'coral' },
      { label: 'OpenAI' },
      { label: 'Claude', variant: 'cyan' },
    ],
    stats: [
      { b: 'Guardrails', span: 'approved answers' },
      { b: 'Human', span: 'handoff path' },
      { b: 'Useful', span: 'conversation data' },
    ],
    preview: {
      rows: [['t', 'w40']],
      blocks: ['w100 hi'],
      stats: [
        { b: 'RAG', span: 'YOUR DOCS' },
        { b: 'CRM', span: 'HANDOFF' },
        { b: '24/7', span: 'ANSWERS' },
      ],
    },
  },
  {
    id: 'p4',
    badge: 'E-commerce',
    badgeVariant: '',
    url: 'artisandirect.co',
    glow: 'e',
    title: 'Example: Programmatic Storefront',
    description:
      'An e-commerce concept that creates useful product and category pages from structured catalogue data, with internal links and quality checks.',
    badges: [{ label: 'Next.js', variant: 'emerald' }, { label: 'ISR' }, { label: 'PHP API' }],
    stats: [
      { b: 'Scalable', span: 'page templates' },
      { b: 'Simple', span: 'checkout flow' },
      { b: 'Search ready', span: 'site structure' },
    ],
    preview: {
      rows: [['t', 'w40 hi']],
      blocks: ['w60'],
      stats: [
        { b: 'SEO', span: 'TEMPLATES' },
        { b: 'FAST', span: 'PAGES' },
        { b: 'DATA', span: 'CATALOGUE' },
      ],
    },
  },
  {
    id: 'p5',
    badge: 'Fintech',
    badgeVariant: 'v',
    url: 'invoicepilot.com',
    glow: 'c',
    revealDelay: '.1s',
    title: 'Example: Freelancer Billing',
    description:
      'A billing concept for freelancers with recurring invoices, payment reminders, status tracking, and a simple client dashboard.',
    badges: [
      { label: 'Vue.js', variant: 'cyan' },
      { label: 'TypeScript' },
      { label: 'Laravel PHP', variant: 'violet' },
    ],
    stats: [
      { b: 'Recurring', span: 'invoices' },
      { b: 'Clear', span: 'payment status' },
      { b: 'Automatic', span: 'reminders' },
    ],
    preview: {
      rows: [['t hi', 'w40'], ['w100', 'w40']],
      stats: [
        { b: 'BILL', span: 'CLIENTS' },
        { b: 'TRACK', span: 'PAYMENTS' },
        { b: 'EMAIL', span: 'REMINDERS' },
      ],
    },
  },
  {
    id: 'p6',
    badge: 'Logistics',
    badgeVariant: 'o',
    url: 'fleetlens.io',
    glow: 'v',
    revealDelay: '.2s',
    title: 'Example: Fleet Operations Dashboard',
    description:
      'A logistics concept that receives location events, shows vehicle activity in real time, and alerts staff when important rules are triggered.',
    badges: [{ label: 'C# .NET', variant: 'emerald' }, { label: 'React', variant: 'cyan' }, { label: 'SignalR' }],
    stats: [
      { b: 'Reliable', span: 'event handling' },
      { b: 'Live', span: 'operations view' },
      { b: 'Useful', span: 'route alerts' },
    ],
    preview: {
      rows: [['t', 'w40 hi']],
      blocks: ['w100 hi', 'w60'],
      stats: [
        { b: 'LIVE', span: 'LOCATIONS' },
        { b: 'ALERT', span: 'EVENTS' },
        { b: 'API', span: 'INGESTION' },
      ],
    },
  },
];

export const PORTFOLIO_CASES = {
  p1: {
    tag: 'Illustrative concept · B2B SaaS',
    title: 'Example: B2B Lead Intelligence',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'AWS'],
    intro:
      'A product concept for sales teams that need one place to research leads, track usage, and review lead quality.',
    rows: [
      ['Core users', 'Sales and growth teams'],
      ['Possible architecture', 'Next.js, TypeScript, PostgreSQL, and Stripe'],
      ['Key workflow', 'Import leads, enrich records, score fit, and export approved contacts'],
      ['Important controls', 'Team roles, usage limits, audit history, and data-quality checks'],
    ],
    note: 'Illustrative example only. Final features, technology, cost, and delivery time depend on the approved scope.',
  },
  p2: {
    tag: 'Illustrative concept · HealthTech',
    title: 'Example: Practice Management',
    stack: ['C# .NET 8', 'React', 'SQL Server', 'Azure'],
    intro:
      'A practice-management concept with appointment booking, patient access, staff tools, and a careful path away from an older system.',
    rows: [
      ['Core users', 'Patients, practitioners, and operations staff'],
      ['Possible architecture', 'C#/.NET API, React, SQL Server, and Azure'],
      ['Key workflow', 'Book appointments, manage schedules, and share approved information'],
      ['Important controls', 'Role-based access, audit logs, migration checks, and privacy review'],
    ],
    note: 'Illustrative example only. Healthcare projects require a separate security, privacy, and compliance review.',
  },
  p3: {
    tag: 'Illustrative concept · AI support',
    title: 'Example: AI Support Assistant',
    stack: ['Next.js', 'OpenAI', 'Claude', 'Vector DB', 'Resend'],
    intro:
      'An AI assistant concept that answers from approved business content, gathers useful context, and hands complex questions to a person.',
    rows: [
      ['Core users', 'Website visitors and support teams'],
      ['Possible architecture', 'Next.js, an approved AI provider, a knowledge store, and CRM integration'],
      ['Key workflow', 'Ask, find approved information, answer clearly, or request human help'],
      ['Important controls', 'Source citations, topic limits, privacy rules, and conversation review'],
    ],
    note: 'Illustrative example only. AI output must be tested, monitored, and limited to approved use cases.',
  },
  p4: {
    tag: 'Illustrative concept · E-commerce',
    title: 'Example: Programmatic Storefront',
    stack: ['Next.js', 'ISR', 'PHP API', 'Cloudflare', 'Stripe'],
    intro:
      'An e-commerce concept that turns structured catalogue data into useful product and category pages with consistent quality controls.',
    rows: [
      ['Core users', 'Buyers, sellers, and catalogue managers'],
      ['Possible architecture', 'Next.js, a catalogue API, edge caching, and Stripe'],
      ['Key workflow', 'Manage products, publish useful pages, browse the catalogue, and complete checkout'],
      ['Important controls', 'Content quality, canonical URLs, stock data, and sitemap management'],
    ],
    note: 'Illustrative example only. Search performance depends on content quality, competition, authority, and ongoing maintenance.',
  },
  p5: {
    tag: 'Illustrative concept · Billing',
    title: 'Example: Freelancer Billing',
    stack: ['Vue.js', 'TypeScript', 'Laravel PHP', 'MySQL', 'Stripe'],
    intro:
      'A billing concept for freelancers who need recurring invoices, payment status, reminders, and a simple client view.',
    rows: [
      ['Core users', 'Freelancers, small teams, and their clients'],
      ['Possible architecture', 'Vue, TypeScript, Laravel, MySQL, and Stripe'],
      ['Key workflow', 'Create an invoice, send it, track payment, and follow up when needed'],
      ['Important controls', 'Tax settings, payment events, access rules, and reliable email delivery'],
    ],
    note: 'Illustrative example only. Payment and tax requirements must be reviewed for the countries where the product operates.',
  },
  p6: {
    tag: 'Illustrative concept · Logistics',
    title: 'Example: Fleet Operations Dashboard',
    stack: ['C# .NET', 'React', 'SignalR', 'Redis', 'TimescaleDB'],
    intro:
      'A logistics concept that receives vehicle events, presents live activity, and alerts staff when an important rule is triggered.',
    rows: [
      ['Core users', 'Dispatchers, fleet managers, and support teams'],
      ['Possible architecture', 'C#/.NET, React, SignalR, Redis, and a time-series database'],
      ['Key workflow', 'Receive events, validate data, update the live view, and create alerts'],
      ['Important controls', 'Retries, duplicate protection, access rules, and event history'],
    ],
    note: 'Illustrative example only. Capacity and performance targets are confirmed after expected data volume is known.',
  },
};