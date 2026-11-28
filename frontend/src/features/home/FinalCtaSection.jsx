import { ActionButton } from '../../components/ui';
import { IconArrowRight } from '../../lib/icons.jsx';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function FinalCtaSection() {
  useScrollReveal();

  return (
    <section className="wrap" aria-labelledby="cta-title" style={{ paddingBottom: 'clamp(40px,6vw,80px)' }}>
      <div className="cta-band reveal">
        <h2 id="cta-title" className="display-head">
          Ready to Turn Your Idea into a <span className="hl-indigo">Working Product?</span>
        </h2>
        <p className="lead-sub">
          Tell us what you want to build or improve. AlkaraTech will review your needs and recommend a
          practical next step, timeline, and technology plan.
        </p>
        <div className="hero-ctas">
          <ActionButton variant="primary" size="lg" shine className="magnetic" iconRight={<IconArrowRight />}>
            Plan Your Project
          </ActionButton>
          <ActionButton variant="outline" size="lg" className="magnetic" open="booking" iconLeft={<IconCalendar />}>
            Book a Strategy Call
          </ActionButton>
        </div>
      </div>
    </section>
  );
}