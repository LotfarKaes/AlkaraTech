/** MVP calculator logic (from js/main.js). */

const BASE_DAYS_LO = 3;
const BASE_DAYS_HI = 6;
const BASE_LO = 1100;
const BASE_HI = 1700;

export const ESTIMATOR_FEATURES = [
  {
    id: 'auth',
    title: 'User Authentication & Roles',
    sub: 'Email + OAuth, role-based access, team invites',
    meta: 'auth',
    days: 3,
    lo: 900,
    hi: 1400,
    defaultOn: true,
  },
  {
    id: 'stripe',
    title: 'Stripe Subscriptions',
    sub: 'Plans, trials, webhooks, customer portal',
    meta: 'billing',
    days: 3,
    lo: 1100,
    hi: 1600,
    defaultOn: true,
  },
  {
    id: 'ai',
    title: 'Custom AI Chatbot / Agent',
    sub: 'LLM integration, RAG on your docs, usage metering',
    meta: 'AI',
    days: 4,
    lo: 1600,
    hi: 2400,
    defaultOn: false,
  },
  {
    id: 'analytics',
    title: 'Admin Analytics Dashboard',
    sub: 'Users, revenue, churn — charts + data tables',
    meta: 'analytics',
    days: 3,
    lo: 1000,
    hi: 1500,
    defaultOn: false,
  },
  {
    id: 'seo',
    title: 'Programmatic SEO Blog',
    sub: 'MDX content engine, auto sitemaps, OG images',
    meta: 'SEO',
    days: 2,
    lo: 700,
    hi: 1100,
    defaultOn: false,
  },
  {
    id: 'rescue',
    title: 'Legacy PHP / Lovable Code Rescue',
    sub: 'Audit + refactor existing prototype to production stack',
    meta: 'rescue',
    days: 4,
    lo: 1400,
    hi: 2100,
    defaultOn: false,
  },
];

export function computeEstimate(selectedIds) {
  const on = ESTIMATOR_FEATURES.filter((f) => selectedIds.has(f.id));
  let dLo = BASE_DAYS_LO;
  let dHi = BASE_DAYS_HI;
  let lo = BASE_LO;
  let hi = BASE_HI;
  const n = on.length;

  on.forEach((f) => {
    dLo += f.days;
    dHi += f.days + 1;
    lo += f.lo;
    hi += f.hi;
  });

  let adjLo = lo;
  let adjHi = hi;
  if (n >= 4) {
    adjLo = Math.round(adjLo * 0.9);
    adjHi = Math.round(adjHi * 0.92);
  }
  if (n >= 6) {
    adjLo = Math.round(adjLo * 0.94);
    adjHi = Math.round(adjHi * 0.95);
  }

  const barWidth = Math.min(14 + dLo * 5.2, 100);
  const featNote = `${n} feature${n === 1 ? '' : 's'} selected · core SaaS foundation included`;

  return {
    daysLabel: `${dLo}–${dHi}`,
    priceLabel: '[PRICE RANGE]',
    barWidth,
    featNote,
    featureCount: n,
  };
}

export function isValidEmail(value) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim());
}