/** Single source for billing — $35/hour, 8h billable day (estimator + cards). */

export const HOURLY_RATE = 35;
export const HOURS_PER_DAY = 8;
export const HOURLY_LABEL = '$35/hour';
export const HOURLY_LABEL_LONG = '$35 per hour';

export function formatUsd(amount) {
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}

export function priceForHours(hours) {
  return hours * HOURLY_RATE;
}

export function priceForDays(days) {
  return priceForHours(days * HOURS_PER_DAY);
}

export function formatPriceRange(lo, hi) {
  return `${formatUsd(lo)}–${formatUsd(hi)}`;
}

/** Low/high $ for a feature spanning `days` … `days + 1` delivery days. */
export function featureDayRangePrice(days) {
  return {
    lo: priceForDays(days),
    hi: priceForDays(days + 1),
  };
}