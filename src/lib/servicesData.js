/**
 * Service tab + card content (from index.html).
 * Icons resolved in ServicesSection via CARD_ICONS map.
 */

import { formatUsd, HOURLY_LABEL, HOURLY_LABEL_LONG, HOURLY_RATE, priceForDays, priceForHours } from './rates.js';

const ONE_HOUR = formatUsd(HOURLY_RATE);
const KIT_PRICE = formatUsd(priceForHours(24));
const FCTO_MONTH = formatUsd(priceForHours(20));
const MVP_FROM = formatUsd(priceForDays(14));

export const SERVICE_TABS = [
  {
    key: 'launch',
    tabId: 'tab-launch',
    panelId: 'panel-launch',
    num: '01',
    label: 'Build & Launch',
    title: 'Build & Launch',
    summary:
      'Turn a clear idea into a working product with the key features needed to test, launch, and learn from real users.',
    cols3: false,
    cards: [
      {
        id: 'mvp',
        icon: 'rocket',
        glow: 'c',
        accent: '',
        title: '14-Day SaaS MVP Launch',
        description:
          'A focused SaaS product planned, built, tested, and deployed in a short sprint. A 14-day launch is available when the scope is suitable.',
        features: [
          'User authentication, roles & team invites',
          'Stripe subscriptions, trials & webhooks',
          'Admin analytics dashboard',
          'Cloud deploy (Vercel / AWS) + CI/CD',
        ],
        badges: [
          { label: 'Next.js', variant: 'cyan' },
          { label: 'TypeScript' },
          { label: 'Stripe', variant: 'emerald' },
          { label: 'PostgreSQL' },
        ],
        price: { kind: 'from', value: MVP_FROM, suffix: `after review · ${HOURLY_LABEL_LONG}` },
        cta: { label: 'Discuss Your MVP', variant: 'primary' },
      },
      {
        id: 'micro-saas',
        icon: 'ai',
        glow: 'v',
        accent: 'violet',
        title: 'Micro-SaaS & Custom AI Wrapper',
        description:
          'Turn OpenAI, Claude, or another AI model into a focused product that solves one clear customer problem.',
        features: [
          'OpenAI / Claude / open-model API integration',
          'Streaming chat UX + usage metering',
          'Credit-based or subscription billing',
          'RAG on your own docs & data',
        ],
        badges: [
          { label: 'OpenAI', variant: 'violet' },
          { label: 'Claude', variant: 'violet' },
          { label: 'Next.js' },
          { label: 'Vector DB' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Discuss Your Product', variant: 'violet' },
      },
      {
        id: 'website',
        icon: 'globe',
        glow: 'e',
        accent: 'emerald',
        title: 'High-Converting Startup Website & Waitlist',
        description:
          'A clear, fast website that explains your product, captures interest, and gives search engines the right information.',
        features: [
          'Performance, accessibility, and SEO checks',
          'Email capture + referral waitlist mechanics',
          'Blog / programmatic SEO foundation',
          'Analytics, OG tags & structured data wired',
        ],
        badges: [
          { label: 'Next.js', variant: 'emerald' },
          { label: 'Tailwind' },
          { label: 'SEO', variant: 'cyan' },
          { label: 'Resend' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Plan Your Website', variant: 'primary' },
      },
      {
        id: 'portal',
        icon: 'portal',
        glow: 'o',
        accent: 'coral',
        title: 'Custom Client Portal & Booking App',
        description:
          'Give clients one secure place to book, pay, share files, and follow the progress of their work.',
        features: [
          'Calendar sync & automated reminders',
          'Stripe deposits & invoicing',
          'Client dashboards & file exchange',
          'Role-based access for staff',
        ],
        badges: [
          { label: 'Vue.js', variant: 'coral' },
          { label: 'TypeScript' },
          { label: 'Stripe' },
          { label: 'C# API' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Discuss Your Portal', variant: 'violet' },
      },
    ],
  },
  {
    key: 'fix',
    tabId: 'tab-fix',
    panelId: 'panel-fix',
    num: '02',
    label: 'Upgrade & Rescue',
    title: 'Upgrade & Rescue',
    summary:
      'Improve an AI-built prototype or older system without losing the useful features and design work you already have.',
    cols3: false,
    cards: [
      {
        id: 'rescue',
        icon: 'wrench',
        glow: 'c',
        accent: '',
        title: 'AI-to-Production Code Rescue',
        description:
          'We review your Lovable, Bolt, or Replit app, keep what works, and strengthen the parts that need better security, data, or code quality.',
        features: [
          'Full audit: security, data model, scalability',
          'Refactor to typed React / Next.js / C# architecture',
          'Proper database schema + migrations',
          'Keep your design intent & working flows',
        ],
        badges: [
          { label: 'Lovable', variant: 'cyan' },
          { label: 'Bolt', variant: 'violet' },
          { label: 'Replit' },
          { label: '→ Next.js', variant: 'emerald' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Request an App Review', variant: 'primary' },
      },
      {
        id: 'php',
        icon: 'migrate',
        glow: 'v',
        accent: 'violet',
        title: 'Legacy PHP to Modern Stack Migration',
        description:
          'Modernise an older PHP application step by step. We plan redirects, protect important search content, and move data with careful checks.',
        features: [
          'Full URL redirect and SEO migration plan',
          'PHP → Next.js / React / Vue component rebuild',
          'Data migration with parallel-run verification',
          '30-day post-launch Search Console watch',
        ],
        badges: [
          { label: 'PHP 5/7', variant: 'violet' },
          { label: '→ Next.js', variant: 'cyan' },
          { label: 'React' },
          { label: 'Vue.js' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Plan Your Migration', variant: 'violet' },
      },
      {
        id: 'dotnet',
        icon: 'dotnet',
        glow: 'e',
        accent: 'emerald',
        title: 'C# / .NET Backend & API Work',
        description:
          'Build or improve dependable APIs, third-party integrations, background jobs, and slow database queries.',
        features: [
          '.NET Web API design & hardening',
          'Webhook & queue architecture (retry, idempotency)',
          'Database query optimization & indexing',
          'Load-tested, documented REST endpoints',
        ],
        badges: [
          { label: 'C#', variant: 'emerald' },
          { label: '.NET 8' },
          { label: 'SQL Server' },
          { label: 'Redis' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Discuss Your Backend', variant: 'primary' },
      },
      {
        id: 'devops',
        icon: 'cloud',
        glow: 'o',
        accent: 'coral',
        title: 'Cloud Hosting & DevOps Setup',
        description: 'Set up hosting that is secure, monitored, backed up, and simple for your team to maintain.',
        features: [
          'AWS / Vercel / Linux VPS architecture',
          'CI/CD pipelines (GitHub Actions)',
          'Automated backups & restore drills',
          'SSL, CDN, uptime alerts & log rotation',
        ],
        badges: [
          { label: 'AWS', variant: 'coral' },
          { label: 'Vercel' },
          { label: 'Docker' },
          { label: 'Linux' },
        ],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Review Your Hosting', variant: 'violet' },
      },
    ],
  },
  {
    key: 'advisory',
    tabId: 'tab-advisory',
    panelId: 'panel-advisory',
    num: '03',
    label: 'Growth & Support',
    title: 'Growth & Support',
    summary:
      'Get practical technical guidance, ongoing development help, analytics, and search improvements after launch.',
    cols3: true,
    cards: [
      {
        id: 'strategy',
        icon: 'audit',
        glow: 'c',
        accent: '',
        title: '1-Hour Founder Strategy & Tech Audit',
        description:
          'Review your idea or codebase, discuss the best next steps, and leave with a clear, prioritised action plan.',
        features: [
          'Live architecture & code audit',
          'Tech stack blueprint + cost plan',
          'Recording + written roadmap in 24h',
          'Clear next steps after the call',
        ],
        badges: [
          { label: HOURLY_LABEL, variant: 'cyan' },
          { label: '60 min' },
          { label: 'Recorded', variant: 'emerald' },
        ],
        price: { kind: 'flat', value: ONE_HOUR, suffix: `one-time · ${HOURLY_LABEL_LONG}` },
        cta: { label: 'Book a Strategy Call', variant: 'primary', open: 'booking' },
      },
      {
        id: 'cto',
        icon: 'team',
        glow: 'v',
        accent: 'violet',
        title: 'Monthly Fractional CTO & Dev Partner',
        description:
          'Ongoing technical leadership and hands-on development without hiring a full-time technical executive.',
        features: [
          'Weekly feature sprints, shipped',
          'Code reviews & engineering standards',
          'Scaling, hiring & vendor decisions',
          'Priority Slack access — pause anytime',
        ],
        badges: [
          { label: `${FCTO_MONTH}/mo`, variant: 'violet' },
          { label: HOURLY_LABEL },
          { label: 'Clear agreement' },
        ],
        price: { kind: 'monthly', value: FCTO_MONTH, suffix: `· ${HOURLY_LABEL_LONG}` },
        cta: { label: 'Discuss Ongoing Support', variant: 'violet' },
      },
      {
        id: 'boilerplate',
        icon: 'kit',
        glow: 'e',
        accent: 'emerald',
        title: 'Production SaaS Boilerplate Kits',
        description:
          'A reusable starter project with common SaaS features, documentation, and deployment guidance.',
        features: [
          'Next.js + TypeScript + Tailwind app shell',
          'Auth, roles, Stripe & webhooks pre-wired',
          'C# (.NET) & PHP (Laravel) API adapters',
          'Deploy templates + 30 min setup video',
        ],
        badges: [
          { label: KIT_PRICE, variant: 'emerald' },
          { label: HOURLY_LABEL },
          { label: 'Setup guide' },
        ],
        price: { kind: 'flat', value: KIT_PRICE, suffix: `one-time · ${HOURLY_LABEL_LONG}` },
        cta: {
          label: 'Ask About the Kit',
          variant: 'primary',
          open: 'toast',
          toastMessage: 'The purchase link will be available after checkout is connected.',
        },
      },
    ],
  },
  {
    key: 'growth',
    tabId: 'tab-growth',
    panelId: 'panel-growth',
    num: '04',
    label: 'AI Automation',
    title: 'AI Automation',
    summary:
      'Use AI to handle repeatable work in sales, support, content, reporting, and customer follow-up.',
    cols3: false,
    cards: [
      {
        id: 'sales-agent',
        icon: 'sales',
        glow: 'c',
        accent: '',
        title: '24/7 Custom AI Sales Agent & Chatbot',
        description:
          'A helpful assistant trained on approved business information. It can answer common questions, qualify leads, and pass conversations to a person.',
        features: [
          'Trained on your docs, pricing & FAQs',
          'Calendar booking + CRM integration',
          'Lead qualification & human handoff',
          'Brand-voiced, guardrailed, multilingual',
        ],
        badges: [{ label: 'GPT-4o / Claude', variant: 'cyan' }, { label: 'Calendar' }, { label: 'CRM Sync' }],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Discuss an AI Assistant', variant: 'primary' },
      },
      {
        id: 'outreach',
        icon: 'leads',
        glow: 'v',
        accent: 'violet',
        title: 'AI Lead Generation & Outreach Pipeline',
        description:
          'Build a careful outreach process that researches suitable leads, prepares relevant messages, and sends replies to the right person.',
        features: [
          'Target buyer sourcing & enrichment',
          'AI-personalized email + LinkedIn flows',
          'Reply detection & smart follow-up',
          'Deliverability: warmup, spintax, pacing',
        ],
        badges: [{ label: 'Enrichment', variant: 'violet' }, { label: 'Email' }, { label: 'LinkedIn' }],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Plan Your Lead Workflow', variant: 'violet' },
      },
      {
        id: 'pseo',
        icon: 'seo',
        glow: 'e',
        accent: 'emerald',
        title: 'Programmatic SEO Page Engine',
        description:
          'Create useful landing pages from structured data, with clear templates, internal links, and quality checks before publishing.',
        features: [
          'High-intent keyword clustering',
          'Automated Next.js page generation',
          'Auto-generated sitemaps & interlinks',
          'Search Console indexing pipeline',
        ],
        badges: [{ label: 'Next.js', variant: 'emerald' }, { label: 'SEO', variant: 'cyan' }, { label: 'ISR' }],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Discuss SEO Automation', variant: 'primary' },
      },
      {
        id: 'crm',
        icon: 'crm',
        glow: 'o',
        accent: 'coral',
        title: 'Smart CRM, Analytics & Funnel Automation',
        description:
          'Connect analytics, payments, email, and your CRM so your team can understand the customer journey and follow up at the right time.',
        features: [
          'PostHog / GA4 event architecture',
          'Stripe MRR, churn & LTV dashboards',
          'Onboarding & win-back email automation',
          'Weekly revenue-driver digest',
        ],
        badges: [{ label: 'PostHog', variant: 'coral' }, { label: 'Stripe' }, { label: 'Resend' }],
        price: { kind: 'from', value: HOURLY_LABEL_LONG, suffix: 'after review' },
        cta: { label: 'Review Your Funnel', variant: 'violet' },
      },
    ],
  },
];