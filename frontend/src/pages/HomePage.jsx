import { useState } from 'react';
import { Button, GlassCard, Modal, Pill } from '../components/ui';

/** Landing page — full home sections arrive in Steps 5–7. */
export function HomePage() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <div className="wrap px-0 py-[clamp(120px,18vw,160px)]">
        <Pill dot className="mb-6">
          Step 4 of 10
        </Pill>

        <h1 className="display-head mb-5 max-w-2xl text-[clamp(2rem,4.5vw,2.75rem)] leading-[1.1]">
          UI kit — <span className="hl-indigo">Button</span>, <span className="hl-amber">GlassCard</span>,{' '}
          <span className="hl-green">Pill</span>, Modal
        </h1>

        <p className="lead-sub mb-10 max-w-xl">
          Reusable components live in <code className="font-mono text-cyan">src/components/ui/</code>. Import
          from the barrel file <code className="font-mono text-cyan">components/ui</code> so paths stay short.
        </p>

        <section aria-labelledby="ui-pills" className="mb-12">
          <h2 id="ui-pills" className="mb-4 font-mono text-xs uppercase tracking-widest text-ink-3">
            Pills
          </h2>
          <div className="flex flex-wrap gap-3">
            <Pill dot>Default</Pill>
            <Pill variant="violet" dot>
              Violet
            </Pill>
            <Pill variant="coral" dot>
              Coral
            </Pill>
            <Pill variant="emerald" dot>
              Emerald
            </Pill>
          </div>
        </section>

        <section aria-labelledby="ui-buttons" className="mb-12">
          <h2 id="ui-buttons" className="mb-4 font-mono text-xs uppercase tracking-widest text-ink-3">
            Buttons
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" shine>
              Primary + shine
            </Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="violet">Violet</Button>
            <Button variant="primary" size="sm">
              Small
            </Button>
          </div>
          <Button className="mt-4" variant="primary" onClick={() => setDemoOpen(true)}>
            Open modal demo
          </Button>
        </section>

        <section aria-labelledby="ui-glass" className="mb-12">
          <h2 id="ui-glass" className="mb-4 font-mono text-xs uppercase tracking-widest text-ink-3">
            Glass cards
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <GlassCard className="p-6" hoverLift>
              <p className="font-display text-lg font-semibold text-ink">Hover lift</p>
              <p className="mt-2 text-sm text-ink-2">Pointer over this card to see motion.</p>
            </GlassCard>
            <GlassCard className="p-6" glow="c">
              <p className="font-display text-lg font-semibold text-ink">Cyan glow border</p>
              <p className="mt-2 text-sm text-ink-2">
                <code className="font-mono text-cyan">glow=&quot;c&quot;</code>
              </p>
            </GlassCard>
            <GlassCard className="p-6" glow="v">
              <p className="font-display text-lg font-semibold text-ink">Violet glow</p>
            </GlassCard>
            <GlassCard className="p-6" glow="e">
              <p className="font-display text-lg font-semibold text-ink">Emerald glow</p>
            </GlassCard>
          </div>
        </section>

        <section
          className="rounded-[var(--r-lg)] border border-[color:var(--line)] bg-[color:var(--surface-card)] p-8 text-sm text-ink-2"
          aria-hidden
          style={{ minHeight: '40vh' }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-ink-3">Spacer for scroll test</p>
          <p className="mt-2">Navbar hide-on-scroll still works from Step 3.</p>
        </section>
      </div>

      <Modal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        title="Modal shell (Step 4)"
        subtitle="Real scope & booking forms plug in here during Step 9. Backdrop click or Escape closes."
      >
        <p className="text-sm text-ink-2">
          This uses a React portal on <code className="font-mono text-cyan">document.body</code>, locks scroll, and
          matches <code className="font-mono text-cyan">.modal</code> styles from the static CSS.
        </p>
        <Button className="mt-6" variant="primary" onClick={() => setDemoOpen(false)}>
          Got it
        </Button>
      </Modal>
    </>
  );
}