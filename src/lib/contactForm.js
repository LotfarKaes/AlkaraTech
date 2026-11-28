import { isValidEmail } from './estimator.js';

export const CONTACT_EMPTY = {
  name: '',
  email: '',
  company: '',
  phone: '',
  title: '',
  desc: '',
};

/** Field-level errors — empty object when valid. */
export function validateContactForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'required';
  if (!values.email.trim()) errors.email = 'required';
  else if (!isValidEmail(values.email)) errors.email = 'invalid';
  if (!values.desc.trim()) errors.desc = 'required';
  return errors;
}

export function contactFormBannerMessage(errors) {
  if (!errors || Object.keys(errors).length === 0) return null;
  if (errors.email === 'invalid') return 'That email looks off — mind checking it?';
  return 'Please fill in your name, email, and a short description.';
}