import { useState } from 'react';
import { Button, GlassCard, Modal, Pill } from '../../components/ui';

/** Step 4 recap — kept below the hero for learning. */
export function UiKitShowcase() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section className="wrap border-t border-[color:var(--line)] py-16" aria-labelledby="ui-kit-title">
      <Pill dot className="mb-4">
        Step 4 recap
      </Pill>
      <h2 id="ui-kit-title" className="display-head mb-6 text-2xl">
        UI kit reference
      </h2>
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" shine onClick={() => setDemoOpen(true)}>
          Modal demo
        </Button>
        <Button variant="outline">Outline</Button>
      </div>
      <ShowcaseCards />
      <Modal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        title="Modal shell"
        subtitle="Full forms arrive in Step 9."
      >
        <Button variant="primary" onClick={() => setDemoOpen(false)}>
          Close
        </Button>
      </Modal>
    </section>
  );
}

function ShowcaseCards() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      <GlassCard className="p-5" hoverLift>
        <p className="text-sm text-ink-2">GlassCard with hover lift</p>
      </GlassCard>
      <GlassCard className="p-5" glow="v">
        <p className="text-sm text-ink-2">Violet glow border</p>
      </GlassCard>
    </div>
  );
}