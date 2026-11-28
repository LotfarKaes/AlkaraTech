/** Shared theme constants — keep in sync with the static site (js/main.js). */
export const THEME_KEY = 'alkara-theme';

export const THEME_META_COLORS = {
  dark: '#06080F',
  light: '#F3F6FC',
};

export function readStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* ignore */
  }
  return 'dark';
}