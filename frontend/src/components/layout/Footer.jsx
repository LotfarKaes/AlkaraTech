import { Link } from 'react-router-dom';
import { BrandLogo } from '../BrandLogo.jsx';
import { FOOTER_SERVICES, FOOTER_STUDIO, STACK_BADGES } from '../../lib/navigation.js';

function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

const badgeClass = {
  cyan: 'badge b-cyan',
  violet: 'badge b-violet',
  coral: 'badge b-coral',
  emerald: 'badge b-emerald',
};

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="f-about">
            <BrandLogo to="/" />
            <p>
              AlkaraTech is a Sweden-based software studio helping solo founders, startups, and
              individuals build, improve, and grow digital products worldwide.
            </p>
            <div className="socials">
              <a href="[X_URL]" aria-label="AlkaraTech on X" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18.9 2H22l-6.8 7.8L23.3 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.1 3.8H5.3L17.8 20Z" />
                </svg>
              </a>
              <a href="[GITHUB_URL]" aria-label="AlkaraTech on GitHub" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a href="[LINKEDIN_URL]" aria-label="AlkaraTech on LinkedIn" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                </svg>
              </a>
              <a href="mailto:[EMAIL]" aria-label="Email AlkaraTech">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </a>
            </div>
          </div>

          <nav aria-label="Footer services navigation">
            <h4>Services</h4>
            <div className="f-links">
              {FOOTER_SERVICES.map((item) => (
                <Link key={item.label} to={item.to}>
                  <ChevronRight />
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Footer company navigation">
            <h4>Studio</h4>
            <div className="f-links">
              {FOOTER_STUDIO.map((item) => (
                <Link key={item.label} to={item.to}>
                  <ChevronRight />
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <h4>Stack We Ship</h4>
            <div className="stack-badges">
              {STACK_BADGES.map((b) => (
                <span key={b.label} className={badgeClass[b.variant] || 'badge'}>
                  {b.label}
                </span>
              ))}
            </div>
            <p
              className="mt-4 font-mono text-[0.78rem]"
              style={{ color: 'var(--ink-3)' }}
            >
              Based in Sweden · Working with clients worldwide
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 AlkaraTech. From zero to hero, powered by AI.</span>
          <span className="status-line">
            <i aria-hidden />
            Sweden · Remote worldwide
          </span>
          <div className="fb-links">
            <Link to="/">Back to top</Link>
            <button
              type="button"
              className="fb-cta"
              onClick={() => {}}
            >
              Book a call
            </button>
            <a href="mailto:[EMAIL]">[EMAIL]</a>
          </div>
        </div>
      </div>
    </footer>
  );
}