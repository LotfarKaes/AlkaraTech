import { ThemeToggle } from '../components/ThemeToggle.jsx';

/** Landing page — full home sections arrive in Steps 5–7. */
export function HomePage() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="wrap flex flex-col items-center text-center">
        <p className="pill mb-6">
          <span className="dot" aria-hidden />
          Step 2 of 10
        </p>

        <h1 className="display-head mb-5 text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.08]">
          <span className="hl-indigo">Alkara</span>
          <span className="hl-green">Tech</span> — theme &amp; tokens
        </h1>

        <p className="lead-sub mx-auto mb-8 text-center">
          Colours, fonts, and dark/light mode now match the static site. Toggle below — card
          surfaces should flip without a page reload.
        </p>

        <ThemeToggle className="mb-10" />

        <div className="grid w-full max-w-xl gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-[color:var(--line)] bg-bg-2 p-4 text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan">bg / ink</p>
            <p className="mt-1 text-sm text-ink-2">Page background + body text</p>
          </div>
          <div
            className="rounded-lg border border-[color:var(--line)] p-4 text-left"
            style={{ background: 'var(--surface-card)' }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-violet-2">surface</p>
            <p className="mt-1 text-sm text-ink-2">Cards, panels (theme-aware)</p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-[color:var(--chip-bg)] p-4 text-left shadow-[var(--chip-shadow)]">
            <p className="font-mono text-xs uppercase tracking-widest text-hl-amber">accents</p>
            <p className="mt-1 text-sm">
              <span className="hl-indigo">Yellow</span> · <span className="hl-amber">Blue</span> ·{' '}
              <span className="hl-green">Green</span>
            </p>
          </div>
        </div>

        <p className="mt-10 max-w-lg text-sm text-ink-3">
          Tip: open the static <code className="font-mono text-cyan">index.html</code> beside this
          app and flip themes — they share the same <code className="font-mono text-cyan">alkara-theme</code>{' '}
          key in localStorage.
        </p>
      </div>
    </main>
  );
}