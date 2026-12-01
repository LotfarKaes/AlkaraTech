import { formatUsd, HOURLY_LABEL, HOURLY_LABEL_LONG, HOURLY_RATE, priceForDays, priceForHours } from './rates.js';

/** Kit ≈ 24h delivery; MVP anchor = 14 billable days; growth billed hourly. */
const KIT_HOURS = 24;
const MVP_BUILD_DAYS = 14;
const GROWTH_MONTHLY_HOURS = 20;

export const PRICING_PLANS = [
  {
    id: 'kit',
    tag: 'Digital Product',
    title: 'Digital SaaS Boilerplate Kit',
    price: formatUsd(priceForHours(KIT_HOURS)),
    priceSuffix: `one-time · ${HOURLY_LABEL}`,
    description:
      'A reusable Next.js starter project with common SaaS features, documentation, and deployment guidance.',
    perks: [
      'Next.js + TypeScript + Tailwind app shell',
      'Auth, Stripe billing & admin pre-wired',
      'C# / PHP API adapters included',
      'Deploy templates + setup video',
    ],
    glow: 'e',
    cta: {
      label: 'Ask About the Kit',
      variant: 'ghost',
      block: true,
      open: 'toast',
      toastMessage: 'The purchase link will be available after checkout is connected.',
    },
  },
  {
    id: 'call',
    tag: 'Advisory',
    title: '1-Hour Founder Strategy & Tech Audit',
    price: formatUsd(HOURLY_RATE),
    priceSuffix: `one-time · ${HOURLY_LABEL_LONG}`,
    description:
      'A focused 60-minute review of your idea or codebase, followed by clear priorities and practical next steps.',
    perks: [
      'Live architecture & code audit',
      'Tech stack blueprint + cost plan',
      'Recording + written roadmap in 24h',
      'Clear priorities for the next 30 days',
    ],
    glow: 'c',
    revealDelay: '.08s',
    cta: { label: 'Book Strategy Call', variant: 'outline', block: true, open: 'booking' },
  },
  {
    id: 'mvp',
    tag: 'Flagship Build',
    title: '14-Day Full-Stack MVP Build',
    price: `from ${formatUsd(priceForDays(MVP_BUILD_DAYS))}`,
    priceSuffix: `after scoping · ${HOURLY_LABEL_LONG}`,
    description:
      'A focused SaaS MVP planned, built, tested, and deployed in a short sprint, with full code ownership at handover.',
    perks: [
      'Auth, roles, Stripe billing, admin dashboard',
      'Next.js / React / Vue + C# or PHP backend',
      'Cloud deploy, CI/CD, SSL, backups',
      'Performance, accessibility, and SEO checks',
      '100% IP ownership — repo in your name',
    ],
    flagship: true,
    mostPopular: true,
    revealDelay: '.16s',
    cta: { label: 'Launch Your MVP', variant: 'primary', block: true, shine: true, open: 'scope' },
  },
  {
    id: 'growth',
    tag: 'Ongoing Partner',
    title: 'AI Sales & Growth Engine',
    price: formatUsd(priceForHours(GROWTH_MONTHLY_HOURS)),
    priceSuffix: `/month · ${HOURLY_LABEL_LONG}`,
    description:
      'Ongoing technical and automation support for product improvements, lead workflows, analytics, and search growth.',
    perks: [
      '24/7 AI sales agent + chatbot ops',
      'Lead gen & outreach pipeline management',
      'Programmatic SEO page expansion',
      'Weekly growth report + strategy call',
    ],
    glow: 'v',
    revealDelay: '.24s',
    cta: { label: 'Start Partnership', variant: 'violet', block: true, open: 'scope' },
  },
];