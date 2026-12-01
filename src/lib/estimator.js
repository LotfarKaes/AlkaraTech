/** MVP calculator — prices from $35/hour × 8h billable days. */

import { formatPriceRange, HOURS_PER_DAY, HOURLY_LABEL_LONG, HOURLY_RATE, priceForDays } from './rates.js';

const BASE_DAYS_LO = 3;
const BASE_DAYS_HI = 6;

export const ESTIMATOR_FEATURES = [
  {
    id: 'auth',
    title: 'User Authentication & Roles',
    sub: 'Email + OAuth, role-based access, team invites',
    meta: 'auth',
    days: 3,
    defaultOn: true,
  },
  {
    id: 'stripe',
    title: 'Stripe Subscriptions',
    sub: 'Plans, trials, webhooks, customer portal',
    meta: 'billing',
    days: 3,
    defaultOn: true,
  },
  {
    id: 'ai',
    title: 'Custom AI Chatbot / Agent',
    sub: 'LLM integration, RAG on your docs, usage metering',
    meta: 'AI',
    days: 4,
    defaultOn: false,
  },
  {
    id: 'analytics',
    title: 'Admin Analytics Dashboard',
    sub: 'Users, revenue, churn — charts + data tables',
    meta: 'analytics',
    days: 3,
    defaultOn: false,
  },
  {
    id: 'seo',
    title: 'Programmatic SEO Blog',
    sub: 'MDX content engine, auto sitemaps, OG images',
    meta: 'SEO',
    days: 2,
    defaultOn: false,
  },
  {
    id: 'rescue',
    title: 'Legacy PHP / Lovable Code Rescue',
    sub: 'Audit + refactor existing prototype to production stack',
    meta: 'rescue',
    days: 4,
    defaultOn: false,
  },
];

function addFeatureCost(days, dLo, dHi, lo, hi) {
  return {
    dLo: dLo + days,
    dHi: dHi + days + 1,
    lo: lo + priceForDays(days),
    hi: hi + priceForDays(days + 1),
  };
}

export function computeEstimate(selectedIds) {
  const on = ESTIMATOR_FEATURES.filter((f) => selectedIds.has(f.id));
  let dLo = BASE_DAYS_LO;
  let dHi = BASE_DAYS_HI;
  let lo = priceForDays(BASE_DAYS_LO);
  let hi = priceForDays(BASE_DAYS_HI);
  const n = on.length;

  on.forEach((f) => {
    ({ dLo, dHi, lo, hi } = addFeatureCost(f.days, dLo, dHi, lo, hi));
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

  const billableHoursLo = dLo * HOURS_PER_DAY;
  const billableHoursHi = dHi * HOURS_PER_DAY;
  const barWidth = Math.min(14 + dLo * 5.2, 100);
  const featNote = `${n} feature${n === 1 ? '' : 's'} selected · core SaaS foundation included · ${HOURLY_LABEL_LONG}`;

  return {
    daysLabel: `${dLo}–${dHi}`,
    priceLabel: formatPriceRange(adjLo, adjHi),
    hoursLabel: `${billableHoursLo}–${billableHoursHi}h`,
    rateLabel: HOURLY_LABEL_LONG,
    barWidth,
    featNote,
    featureCount: n,
    hourlyRate: HOURLY_RATE,
  };
}

export function isValidEmail(value) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim());
}