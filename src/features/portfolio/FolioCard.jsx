import { cn } from '../../lib/cn.js';
import { FolioPreview } from './FolioPreview.jsx';

const GLOW = { c: 'card-glow-c', v: 'card-glow-v', e: 'card-glow-e', o: 'card-glow-o' };
const BADGE = { v: 'v', o: 'o' };

function IconExternal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function FolioCard({ card, style, onOpen }) {
  const { preview } = card;

  return (
    <article
      className={cn('folio-card glass hover-lift reveal', GLOW[card.glow])}
      style={style}
      data-folio={card.id}
      onClick={() => onOpen(card.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(card.id);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="folio-preview">
        <div className="fp-grid" aria-hidden />
        <span className={cn('folio-badge', BADGE[card.badgeVariant])}>{card.badge}</span>
        <FolioPreview
          url={preview.url ?? card.url}
          rows={preview.rows}
          blocks={preview.blocks}
          stats={preview.stats}
        />
      </div>
      <div className="folio-body">
        <h3>{card.title}</h3>
        <p>{card.description}</p>
        <div className="badges">
          {card.badges.map((b) => (
            <span key={b.label} className={cn('badge', b.variant && `b-${b.variant}`)}>
              {b.label}
            </span>
          ))}
        </div>
        <div className="folio-stats">
          {card.stats.map((s) => (
            <div key={s.b} className="fs">
              <b>{s.b}</b>
              <span>{s.span}</span>
            </div>
          ))}
        </div>
        <span className="folio-open">
          View example details <IconExternal />
        </span>
      </div>
    </article>
  );
}