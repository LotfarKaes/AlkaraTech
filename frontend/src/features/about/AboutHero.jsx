import { Link } from 'react-router-dom';
import { Pill } from '../../components/ui';
import { cn } from '../../lib/cn.js';
import { ABOUT_KPIS, FOUNDER } from '../../lib/aboutData.js';
import { FOUNDER_PORTFOLIO, SITE_EMAIL, SITE_LINKEDIN } from '../../lib/siteContact.js';
import { IconArrowRight } from '../../lib/icons.jsx';
import { BadgeRow } from './BadgeRow.jsx';
import { TiltCard } from './TiltCard.jsx';

function IconArrowDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

export function AboutHero() {
  return (
    <section className="about-hero wrap" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-copy">
          <Pill dot className="reveal">
            Senior-led studio · Sweden → worldwide
          </Pill>
          <h1 id="about-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            About <span className="hl-indigo">Alkara</span>
            <span className="hl-green">Tech</span>
          </h1>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            AlkaraTech is a senior-led software studio based in Malmö, Sweden. We help founders and teams
            ship reliable MVPs, rescue prototypes that need production hardening, and modernise older systems
            without losing momentum.
          </p>
          <div className="hero-ctas reveal" style={{ '--d': '.26s' }}>
            <Link to="/about#contact" className={cn('btn', 'btn-primary', 'btn-lg', 'magnetic')}>
              <span className="shine" aria-hidden>
                <span />
              </span>
              Contact Us
              <IconArrowRight />
            </Link>
            <Link to="/#services" className={cn('btn', 'btn-outline', 'btn-lg', 'magnetic')}>
              View Services
              <IconArrowDown />
            </Link>
          </div>
          <div className="about-kpis reveal" style={{ '--d': '.36s' }}>
            {ABOUT_KPIS.map((kpi) => (
              <div key={kpi.b} className="kpi glass hover-lift">
                <b>{kpi.b}</b>
                <span>{kpi.span}</span>
              </div>
            ))}
          </div>
        </div>

        <TiltCard
          className="profile glass card-glow-c hover-lift reveal-z"
          style={{ '--d': '.18s' }}
          aria-label="Founder profile card"
        >
          <div className="profile-top">
            <div className="avatar" aria-hidden="true">
              <span>{FOUNDER.initials}</span>
            </div>
            <div>
              <h2 className="profile-name">{FOUNDER.name}</h2>
              <p className="profile-role">{FOUNDER.role}</p>
            </div>
          </div>
          <div className="profile-meta">
            <div className="pm">
              <span className="k">Location</span>
              <b>{FOUNDER.location}</b>
            </div>
            <div className="pm">
              <span className="k">Focus</span>
              <b>{FOUNDER.focus}</b>
            </div>
          </div>
          <p className="profile-bio">{FOUNDER.bio}</p>
          <BadgeRow badges={FOUNDER.badges} />
          <div className="profile-links">
            <a className="btn btn-ghost btn-sm" href={`mailto:${SITE_EMAIL}`}>
              Email
            </a>
            <a className="btn btn-outline btn-sm" href={SITE_LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a
              className="btn btn-primary btn-sm profile-portfolio"
              href={FOUNDER_PORTFOLIO}
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </a>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}