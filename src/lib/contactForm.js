/**
 * About-page contact form — validation only (no React / DOM).
 */

import { isValidEmail } from './estimator.js';
import { FORM_MESSAGES } from './formMessages.js';

/** Empty field values when the form resets after a successful submit. */
export const CONTACT_EMPTY = {
  name: '',
  email: '',
  company: '',
  phone: '',
  title: '',
  desc: '',
};

/**
 * Validates the contact form.
 * @returns {Record<string, 'required'|'invalid'>} Empty object when valid.
 */
export function validateContactForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'required';
  if (!values.email.trim()) errors.email = 'required';
  else if (!isValidEmail(values.email)) errors.email = 'invalid';
  if (!values.desc.trim()) errors.desc = 'required';
  return errors;
}

/** Short message shown above the form when validation fails. */
export function contactFormBannerMessage(errors) {
  if (!errors || Object.keys(errors).length === 0) return null;
  if (errors.email === 'invalid') return FORM_MESSAGES.invalidEmail;
  return FORM_MESSAGES.requiredNameEmailDescription;
}

/** Inline hint under a single field (accessibility + usability). */
export function contactFieldMessage(fieldName, fieldError) {
  if (!fieldError) return null;
  if (fieldError === 'invalid') return FORM_MESSAGES.invalidEmail;
  const map = {
    name: FORM_MESSAGES.nameRequired,
    email: FORM_MESSAGES.emailRequired,
    desc: FORM_MESSAGES.descriptionRequired,
  };
  return map[fieldName] ?? null;
}