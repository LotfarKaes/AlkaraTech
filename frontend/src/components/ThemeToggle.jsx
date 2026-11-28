import { useTheme } from '../app/ThemeProvider.jsx';

/** Step 2 preview — moves into the Navbar in Step 3. */
export function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 rounded-full border border-[color:var(--line-2)] bg-[color:var(--surface-card)] px-4 py-2 text-sm font-medium text-ink-2 transition hover:border-cyan hover:text-ink ${className}`}
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={theme === 'light' ? 'Dark mode' : 'Light mode'}
    >
      <span aria-hidden className="text-base leading-none">
        {theme === 'light' ? '🌙' : '☀️'}
      </span>
      <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
    </button>
  );
}