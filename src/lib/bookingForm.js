/**
 * Booking drawer — validation and empty form shape (logic separate from UI).
 */

import { isValidEmail } from './estimator.js';
import { FORM_MESSAGES } from './formMessages.js';

/** Default values when the booking drawer opens. */
export const BOOKING_EMPTY = {
  customerName: '',
  customerEmail: '',
  sessionFocus: '',
};

/**
 * @param {{ customerName: string, customerEmail: string }} formValues
 * @param {string|null} selectedSlotLabel
 * @returns {{ errors: Record<string, string>, banner: string|null }}
 */
export function validateBookingForm(formValues, selectedSlotLabel) {
  const errors = {};

  if (!selectedSlotLabel) {
    errors.slot = 'required';
  }
  if (!formValues.customerName.trim()) {
    errors.customerName = 'required';
  }
  if (!formValues.customerEmail.trim()) {
    errors.customerEmail = 'required';
  } else if (!isValidEmail(formValues.customerEmail)) {
    errors.customerEmail = 'invalid';
  }

  if (Object.keys(errors).length === 0) {
    return { errors: {}, banner: null };
  }

  if (errors.slot && !errors.customerName && !errors.customerEmail) {
    return { errors, banner: FORM_MESSAGES.pickTimeSlot };
  }
  if (errors.customerEmail === 'invalid') {
    return { errors, banner: FORM_MESSAGES.invalidEmail };
  }
  return { errors, banner: FORM_MESSAGES.bookingNameEmail };
}