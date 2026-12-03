/**
 * Project scope modal — options, defaults, and validation (no JSX).
 */

import { isValidEmail } from './estimator.js';
import { FORM_MESSAGES } from './formMessages.js';

/** Empty field values when the scope modal reopens. */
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

/**
 * @returns {Record<string, 'required'|'invalid'>} Empty object when valid.
 */
export function validateScopeForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'required';
  if (!values.email.trim()) errors.email = 'required';
  else if (!isValidEmail(values.email)) errors.email = 'invalid';
  if (!values.idea.trim()) errors.idea = 'required';
  return errors;
}

/** Summary banner for the scope modal when validation fails. */
export function scopeFormBannerMessage(errors) {
  if (!errors || Object.keys(errors).length === 0) return null;
  if (errors.email === 'invalid') return FORM_MESSAGES.invalidEmail;
  return FORM_MESSAGES.requiredNameEmailIdea;
}

/** Inline message under one scope field. */
export function scopeFieldMessage(fieldKey, fieldError) {
  if (!fieldError) return null;
  if (fieldError === 'invalid') return FORM_MESSAGES.invalidEmail;
  const map = {
    name: FORM_MESSAGES.nameRequired,
    email: FORM_MESSAGES.emailRequired,
    idea: FORM_MESSAGES.ideaRequired,
  };
  return map[fieldKey] ?? null;
}