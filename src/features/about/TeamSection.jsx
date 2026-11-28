import { Pill } from '../../components/ui';
import { TEAM_MEMBERS } from '../../lib/aboutData.js';
import { cn } from '../../lib/cn.js';
import { BadgeRow } from './BadgeRow.jsx';
import { MiniList } from './MiniList.jsx';
import { TiltCard } from './TiltCard.jsx';

const GLOW = { c: 'card-glow-c', v: 'card-glow-v' };

export function TeamSection() {
  return (
    <section className="section-pad" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <div className="section-head">
          <Pill dot className="reveal">
            Meet our team
          </Pill>
          <h2 id="team-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Small team. <span className="hl-green">Senior output</span>.
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            AlkaraTech is senior-led and intentionally small: you get direct communication, clear ownership,
            and faster decisions. When your scope needs it, we bring trusted specialist partners for design,
            infrastructure, or QA.
          </p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <TiltCard
              key={member.id}
              className={cn('team-card glass hover-lift reveal', GLOW[member.glow])}
              style={member.revealDelay ? { '--d': member.revealDelay } : undefined}
            >
              <div className="t-head">
                <div className={cn('avatar', member.avatarVariant)} aria-hidden="true">
                  <span>{member.initials}</span>
                </div>
                <div>
                  <h3>{member.name}</h3>
                  <p className="t-role">{member.role}</p>
                </div>
              </div>
              <p className="t-bio">{member.bio}</p>
              {member.badges && <BadgeRow badges={member.badges} />}
              {member.listItems && <MiniList items={member.listItems} style={{ marginTop: 10 }} />}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}