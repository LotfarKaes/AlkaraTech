import { isValidEmail } from './estimator.js';

export const SCOPE_EMPTY = {
  name: '',
  email: '',
  idea: '',
  service: '14-Day SaaS MVP Build',
  stack: 'Next.js + TypeScript (recommended)',
  notes: '',
};

export const SCOPE_SERVICES = [
  '14-Day SaaS MVP Build',
  'Micro-SaaS / AI Wrapper',
  'AI-to-Production Code Rescue',
  'Legacy PHP Migration',
  'Startup Website & Waitlist',
  'Client Portal / Booking App',
  'AI Automation',
  'Monthly Fractional CTO Support',
  'Not sure yet — advise me',
];

export const SCOPE_STACKS = [
  'Next.js + TypeScript (recommended)',
  'React + C# / .NET',
  'Vue.js + Laravel PHP',
  'You decide — architect it for me',
];

export function validateScopeForm(values) {
  if (!values.name.trim() || !values.email.trim() || !values.idea.trim()) {
    return 'Please fill in your name, email and project idea.';
  }
  if (!isValidEmail(values.email)) {
    return 'That email looks off — mind checking it?';
  }
  return null;
}