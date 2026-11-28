import { Pill } from '../../components/ui';
import { MISSION_ITEMS, PRINCIPLE_CARDS, VISION_ITEMS } from '../../lib/aboutData.js';
import { MiniList } from './MiniList.jsx';
import { TiltCard } from './TiltCard.jsx';

export function MissionSection() {
  return (
    <section className="section-pad" id="mission" aria-labelledby="mission-title">
      <div className="wrap">
        <div className="section-head">
          <Pill variant="emerald" dot className="reveal">
            Our mission
          </Pill>
          <h2 id="mission-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Build software that survives <span className="hl-indigo">real life</span>
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            We help founders move from “it works on my laptop” to “it runs in production” with clear scope,
            production-ready code, and calm operational ownership.
          </p>
        </div>

        <div className="mission-grid reveal" style={{ '--d': '.18s' }}>
          {MISSION_ITEMS.map((item) => (
            <div key={item.num} className="mission-item glass hover-lift">
              <span className="mi-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>

        <div className="about-cards">
          {PRINCIPLE_CARDS.map((card) => (
            <TiltCard
              key={card.title}
              className="about-card glass hover-lift reveal"
              style={card.revealDelay ? { '--d': card.revealDelay } : undefined}
            >
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <MiniList items={card.items} />
            </TiltCard>
          ))}
        </div>

        <div className="vision-grid">
          {VISION_ITEMS.map((item) => (
            <div
              key={item.title}
              className="vision-item glass hover-lift reveal"
              style={item.revealDelay ? { '--d': item.revealDelay } : undefined}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}