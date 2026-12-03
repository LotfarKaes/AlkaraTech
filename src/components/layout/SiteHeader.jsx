import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../BrandLogo.jsx';
import { ThemeToggle } from '../ThemeToggle.jsx';
import { ActionButton, Button } from '../ui';
import { useActiveNavSection } from '../../hooks/useActiveNavSection.js';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock.js';
import { useNavbarScroll } from '../../hooks/useNavbarScroll.js';
import { scrollToPageTop } from '../../hooks/useHashScroll.js';
import { PRIMARY_NAV } from '../../lib/navigation.js';
import { IconArrowRight, IconWarn } from '../../lib/icons.jsx';

function NavItem({ item, activeHash }) {
  const location = useLocation();
  const isActive = item.path
    ? location.pathname === item.path
    : location.pathname === '/' && item.hash === activeHash;

  const onNavClick = () => {
    if (!item.path) return;
    const onSameRoute = location.pathname === item.path && !location.hash;
    if (onSameRoute) scrollToPageTop();
  };

  return (
    <Link to={item.to} className={isActive ? 'active' : undefined} onClick={onNavClick}>
      {item.label}
    </Link>
  );
}

export function SiteHeader() {
  const { scrolled, hidden } = useNavbarScroll();
  const activeHash = useActiveNavSection();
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
              <NavItem key={item.label} item={item} activeHash={activeHash} />
            ))}
          </div>

          <ThemeToggle />

          <div className="nav-ctas">
            <ActionButton variant="outline" size="sm" iconLeft={<IconWarn />} open="booking">
              Book a Strategy Call
            </ActionButton>
            <ActionButton variant="primary" size="sm" iconRight={<IconArrowRight />} open="scope">
              Launch Your MVP
            </ActionButton>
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

      <div
        className={`mnav${mobileOpen ? ' open' : ''}`}
        id="mnav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <button type="button" className="mnav-bg" aria-label="Close menu" onClick={closeMobile} tabIndex={mobileOpen ? 0 : -1} />
        <div className="mnav-panel">
          <div className="mnav-theme">
            <span className="mnav-theme-label">Appearance</span>
            <ThemeToggle variant="labeled" />
          </div>

          {PRIMARY_NAV.map((item, i) => (
            <Link
              key={item.label}
              to={item.to}
              className="mnav-a"
              onClick={() => {
                closeMobile();
                if (item.path && location.pathname === item.path && !location.hash) scrollToPageTop();
              }}
            >
              {item.label}
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
            </Link>
          ))}

          <div className="mnav-ctas">
            <ActionButton variant="outline" block open="booking">
              Book a Strategy Call
            </ActionButton>
            <ActionButton variant="primary" block iconRight={<IconArrowRight />} open="scope">
              Launch Your MVP
            </ActionButton>
          </div>
        </div>
      </div>
    </>
  );
}