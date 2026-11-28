import { useRef } from 'react';
import { ActionButton, Pill } from '../../components/ui';
import { IconArrowRight } from '../../lib/icons.jsx';
import { useMagnetic } from '../../hooks/useMagnetic.js';
import { HeroDashboard } from './HeroDashboard.jsx';

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}

const TRUST_ITEMS = ['Full IP ownership', 'Direct, clear communication', 'Scope agreed before development'];

export function HeroSection() {
  const primaryRef = useRef(null);
  const outlineRef = useRef(null);
  useMagnetic(primaryRef);
  useMagnetic(outlineRef);

  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <Pill dot className="reveal">
            Based in Sweden · Working with founders worldwide
          </Pill>
          <h1 id="hero-title" className="display-head">
            <span className="line">
              <span style={{ '--d': '.08s' }}>From Idea to a</span>
            </span>
            <span className="line">
              <span style={{ '--d': '.18s' }} className="hl-indigo">
                Working SaaS Product
              </span>
            </span>
            <span className="line">
              <span style={{ '--d': '.28s' }}>
                in as Little as <span className="hl-green">14 Days</span>.
              </span>
            </span>
          </h1>
          <p className="hero-sub lead-sub reveal" style={{ '--d': '.35s' }}>
            <strong>AlkaraTech</strong> helps solo founders and startups plan, build, and launch reliable
            software. We also rescue apps made with Lovable, Bolt, and Replit, modernise older systems,
            and create practical AI automations.
          </p>
          <div className="hero-ctas reveal" style={{ '--d': '.45s' }}>
            <ActionButton ref={primaryRef} className="magnetic" variant="primary" size="lg" shine open="scope">
              Plan Your Project
              <IconArrowRight />
            </ActionButton>
            <ActionButton ref={outlineRef} className="magnetic" variant="outline" size="lg" open="booking" iconLeft={<IconCalendar />}>
              Book a 1-Hour Strategy Call
            </ActionButton>
          </div>
          <div className="hero-trust reveal" style={{ '--d': '.55s' }}>
            {TRUST_ITEMS.map((label) => (
              <span key={label} className="tick">
                <IconCheck />
                {label}
              </span>
            ))}
          </div>
        </div>
        <HeroDashboard />
      </div>
    </section>
  );
}