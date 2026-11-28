import { useRef } from 'react';
import { useCountUp } from '../../hooks/useCountUp.js';
import { useTilt } from '../../hooks/useTilt.js';

const BAR_HEIGHTS = [
  { d: '0.9s', h: '34%' },
  { d: '1.0s', h: '52%' },
  { d: '1.1s', h: '44%' },
  { d: '1.2s', h: '68%' },
  { d: '1.3s', h: '58%' },
  { d: '1.4s', h: '82%' },
  { d: '1.5s', h: '74%' },
  { d: '1.6s', h: '96%' },
  { d: '1.7s', h: '88%' },
  { d: '1.8s', h: '100%' },
  { d: '1.9s', h: '92%' },
  { d: '2.0s', h: '78%' },
];

const STEPS = [
  { n: 1, label: 'Scope', done: true },
  { n: 2, label: 'Design', done: true },
  { n: 3, label: 'Build', done: true },
  { n: 4, label: 'QA', done: true },
  { n: 5, label: 'Launch', done: false },
];

export function HeroDashboard() {
  const dashRef = useRef(null);
  useTilt(dashRef);
  const { ref: countRef, display: daysDisplay } = useCountUp(14);

  return (
    <div className="hero-visual reveal-z" style={{ '--d': '.25s' }} aria-hidden="true">
      <div className="dash tilt" id="heroDash" ref={dashRef}>
        <div className="tilt-glare" aria-hidden />
        <div className="dash-bar">
          <span className="dot d1" />
          <span className="dot d2" />
          <span className="dot d3" />
          <span className="url">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            app.yourmvp.dev/dashboard
          </span>
          <span className="live">● LIVE BUILD</span>
        </div>
        <div className="dash-body">
          <div className="dcard">
            <div className="k">
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
              </svg>
              Days to Launch
            </div>
            <div className="v v-cyan">
              <span className="count" ref={countRef}>
                {daysDisplay}
              </span>
            </div>
            <div className="sub">for a focused MVP</div>
          </div>
          <div className="dcard">
            <div className="k">
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m22 7-8.5 8.5-5-5L2 17" />
                <path d="M16 7h6v6" />
              </svg>
              Built for Quality
            </div>
            <div className="v v-emerald">Fast &amp; Clear</div>
            <div className="sub">performance · access · SEO</div>
          </div>
          <div className="dcard span2">
            <div className="k">
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--violet-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              </svg>
              Build Velocity — commits / day
            </div>
            <div className="bars">
              {BAR_HEIGHTS.map((bar) => (
                <i key={bar.d} style={{ '--d': bar.d, height: bar.h }} />
              ))}
            </div>
          </div>
          <div className="dcard">
            <div className="k">
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--coral)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <circle cx="12" cy="8" r="6" />
                <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
              </svg>
              IP Ownership
            </div>
            <div className="v v-coral">100%</div>
            <div className="sub">repo + cloud + domain</div>
          </div>
          <div className="dcard">
            <div className="k">
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10Z" />
              </svg>
              Stack
            </div>
            <div className="v" style={{ fontSize: '1.02rem', lineHeight: 1.35 }}>
              Next.js +
              <br />
              C# / PHP
            </div>
          </div>
          <div className="dcard span2">
            <div className="k">
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Sprint Progress
            </div>
            <div className="build-line">
              {STEPS.map((step) => (
                <div key={step.n} className={`step${step.done ? ' done' : ''}`}>
                  <i>{step.n}</i>
                  <b>{step.label}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="fchip fchip-1" style={{ '--cd': '0s' }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <path d="m9 11 3 3L22 4" />
        </svg>
        <span>
          Stripe billing — <b>connected</b>
        </span>
      </div>
      <div className="fchip fchip-2" style={{ '--cd': '-2s' }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" />
        </svg>
        <span>
          AI pair-engineering — <b>active</b>
        </span>
      </div>
      <div className="fchip fchip-3" style={{ '--cd': '-4s' }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--violet-2)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
        </svg>
        <span>
          Deploy — <b>Vercel + AWS</b>
        </span>
      </div>
    </div>
  );
}