import { ActionButton } from '../../components/ui';
import { cn } from '../../lib/cn.js';
import { CARD_ICONS, IconFeatureCheck, TabIconLaunch } from './ServiceIcons.jsx';

const BADGE_CLASS = {
  cyan: 'b-cyan',
  violet: 'b-violet',
  coral: 'b-coral',
  emerald: 'b-emerald',
};

const GLOW = { c: 'card-glow-c', v: 'card-glow-v', e: 'card-glow-e', o: 'card-glow-o' };

function ServicePrice({ price }) {
  if (price.kind === 'from') {
    return (
      <>
        from <b>{price.value}</b>
        {price.suffix ? ` · ${price.suffix}` : ''}
      </>
    );
  }
  if (price.kind === 'monthly') {
    return (
      <>
        <b>{price.value}</b>/month{price.suffix ? ` ${price.suffix}` : ''}
      </>
    );
  }
  return (
    <>
      <b>{price.value}</b>
      {price.suffix ? ` · ${price.suffix}` : ''}
    </>
  );
}

export function ServiceCard({ card }) {
  const Icon = CARD_ICONS[card.icon] || TabIconLaunch;

  return (
    <article className={cn('svc-card glass hover-lift tilt', GLOW[card.glow], card.accent)}>
      <div className="tilt-glare" aria-hidden />
      <div className="svc-ico">
        <Icon />
      </div>
      <h4>{card.title}</h4>
      <p className="svc-desc">{card.description}</p>
      <ul className="svc-feats">
        {card.features.map((feat) => (
          <li key={feat}>
            <IconFeatureCheck />
            {feat}
          </li>
        ))}
      </ul>
      {card.badges?.length > 0 && (
        <div className="badges">
          {card.badges.map((b) => (
            <span key={b.label} className={cn('badge', b.variant && BADGE_CLASS[b.variant])}>
              {b.label}
            </span>
          ))}
        </div>
      )}
      <div className="svc-foot">
        <span className="svc-price">
          <ServicePrice price={card.price} />
        </span>
        <ActionButton
          variant={card.cta.variant}
          size="sm"
          open={card.cta.open ?? 'scope'}
          toastMessage={card.cta.toastMessage}
        >
          {card.cta.label}
        </ActionButton>
      </div>
    </article>
  );
}