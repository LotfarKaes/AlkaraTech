/** Landing page — full home sections arrive in Steps 5–7. */
export function HomePage() {
  return (
    <div className="wrap px-0 py-[clamp(120px,18vw,160px)]">
      <p className="pill mb-6">
        <span className="dot" aria-hidden />
        Step 3 of 10
      </p>

      <h1 className="display-head mb-5 max-w-2xl text-[clamp(2rem,4.5vw,2.75rem)] leading-[1.1]">
        Layout is live — <span className="hl-indigo">navbar</span>,{' '}
        <span className="hl-green">footer</span>, mobile menu
      </h1>

      <p className="lead-sub mb-0 max-w-xl">
        Shrink the browser below 1080px to open the burger menu. Scroll down and back up to see the
        glass bar hide and return. Section links like <code className="font-mono text-cyan">/#services</code>{' '}
        will scroll once we add the home sections in Steps 5–7.
      </p>

      <section className="mt-16 rounded-[var(--r-lg)] border border-[color:var(--line)] bg-[color:var(--surface-card)] p-8 text-sm text-ink-2" aria-hidden style={{ minHeight: '50vh' }}>
        <p className="font-mono text-xs uppercase tracking-widest text-ink-3">Spacer for scroll test</p>
        <p className="mt-2">Keep scrolling to trigger navbar hide-on-scroll-down (same as the static site).</p>
      </section>
    </div>
  );
}