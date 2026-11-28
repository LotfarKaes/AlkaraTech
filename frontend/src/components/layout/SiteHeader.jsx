import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../BrandLogo.jsx';
import { ThemeToggle } from '../ThemeToggle.jsx';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock.js';
import { useNavbarScroll } from '../../hooks/useNavbarScroll.js';
import { PRIMARY_NAV } from '../../lib/navigation.js';

function NavItem({ item }) {
  const location = useLocation();
  const isActive = item.path
    ? location.pathname === item.path
    : location.pathname === '/' && location.hash === item.hash;

  return (
    <Link to={item.to} className={isActive ? 'active' : undefined}>
      {item.label}
    </Link>
  );
}

function WarnIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/** Placeholder until Step 9 wires booking / scope modals. */
function placeholderCta() {
  /* intentional no-op */
}

export function SiteHeader() {
  const { scrolled, hidden } = useNavbarScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  useBodyScrollLock(mobileOpen);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const toggleMobile = useCallback(() => {
    setMobileOpen((open) => !open);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && mobileOpen) closeMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, closeMobile]);

  const location = useLocation();
  useEffect(() => {
    closeMobile();
  }, [location.pathname, location.hash, closeMobile]);

  return (
    <>
      <header className={`nav-wrap${hidden ? ' hide' : ''}`} id="navbar">
        <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Primary navigation">
          <BrandLogo to="/" />

          <div className="nav-links" id="navLinks">
            {PRIMARY_NAV.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </div>

          <ThemeToggle />

          <div className="nav-ctas">
            <button type="button" className="btn btn-outline btn-sm magnetic" onClick={placeholderCta}>
              <WarnIcon />
              Book a Strategy Call
            </button>
            <button type="button" className="btn btn-primary btn-sm magnetic" onClick={placeholderCta}>
              Launch Your MVP
              <ArrowRight />
            </button>
          </div>

          <button
            type="button"
            className={`burger${mobileOpen ? ' open' : ''}`}
            id="burger"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mnav"
            onClick={toggleMobile}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div className={`mnav${mobileOpen ? ' open' : ''}`} id="mnav" role="dialog" aria-modal="true" aria-label="Mobile navigation" aria-hidden={!mobileOpen}>
        <button type="button" className="mnav-bg" aria-label="Close menu" onClick={closeMobile} tabIndex={mobileOpen ? 0 : -1} />
        <div className="mnav-panel">
          <div className="mnav-theme">
            <span className="mnav-theme-label">Appearance</span>
            <ThemeToggle variant="labeled" />
          </div>

          {PRIMARY_NAV.map((item, i) => (
            <Link key={item.label} to={item.to} className="mnav-a" onClick={closeMobile}>
              {item.label}
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
            </Link>
          ))}

          <div className="mnav-ctas">
            <button type="button" className="btn btn-outline" onClick={placeholderCta}>
              Book a Strategy Call
            </button>
            <button type="button" className="btn btn-primary" onClick={placeholderCta}>
              Launch Your MVP
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}