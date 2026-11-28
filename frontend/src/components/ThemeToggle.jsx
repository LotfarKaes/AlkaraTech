import { useTheme } from '../app/ThemeProvider.jsx';

function SunIcon() {
  return (
    <svg
      className="theme-icon theme-icon-sun"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      className="theme-icon theme-icon-moon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

/**
 * @param {'icon' | 'labeled'} variant — compact icon in navbar, labeled row in mobile drawer
 */
export function ThemeToggle({ variant = 'icon', className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  const labelText = theme === 'light' ? 'Dark mode' : 'Light mode';

  if (variant === 'labeled') {
    return (
      <button
        type="button"
        className={`theme-toggle ${className}`}
        onClick={toggleTheme}
        aria-label={nextLabel}
        title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      >
        <SunIcon />
        <MoonIcon />
        <span className="theme-toggle-text">{labelText}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={theme === 'light' ? 'Dark mode' : 'Light mode'}
    >
      <SunIcon />
      <MoonIcon />
    </button>
  );
}