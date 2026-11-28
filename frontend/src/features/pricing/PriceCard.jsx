import { Button } from '../../components/ui';
import { cn } from '../../lib/cn.js';
import { IconFeatureCheck } from '../services/ServiceIcons.jsx';

const GLOW = { c: 'card-glow-c', v: 'card-glow-v', e: 'card-glow-e', o: 'card-glow-o' };

export function PriceCard({ plan, style }) {
  const { cta } = plan;

  return (
    <article
      className={cn(
        'price-card hover-lift reveal',
        plan.flagship ? 'flagship' : 'glass',
        !plan.flagship && plan.glow && GLOW[plan.glow],
      )}
      style={style}
    >
      {plan.mostPopular && <span className="most-pop">⚡ Most Popular</span>}
      <span className="p-tag">{plan.tag}</span>
      <h3>{plan.title}</h3>
      <div className="p-price">
        <b>{plan.price}</b>
        <span>{plan.priceSuffix}</span>
      </div>
      <p className="p-desc">{plan.description}</p>
      <ul>
        {plan.perks.map((line) => (
          <li key={line}>
            <IconFeatureCheck />
            {line}
          </li>
        ))}
      </ul>
      <Button
        variant={cta.variant}
        block={cta.block}
        shine={cta.shine}
        type="button"
        className={cta.shine ? 'magnetic' : undefined}
      >
        {cta.label}
      </Button>
    </article>
  );
}