import { Pill } from '../../components/ui';
import { PRICING_PLANS } from '../../lib/pricingData.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { PriceCard } from './PriceCard.jsx';

export function PricingSection() {
  useScrollReveal();

  return (
    <section className="section-pad" id="pricing" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="section-head">
          <Pill variant="coral" dot className="reveal">
            Clear offers · written scope · no surprises
          </Pill>
          <h2 id="pricing-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Choose the Right <span className="hl-amber">Starting Point</span>
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            All build estimates use <strong>$35 per hour</strong> (8 billable hours per delivery day). Final
            prices are confirmed in writing after the scope is reviewed.
          </p>
        </div>

        <div className="price-grid">
          {PRICING_PLANS.map((plan) => (
            <PriceCard
              key={plan.id}
              plan={plan}
              style={plan.revealDelay ? { '--d': plan.revealDelay } : undefined}
            />
          ))}
        </div>

        <p className="price-note reveal">
          Every project includes a written scope, clear deliverables, and an agreed payment plan before
          development starts.
        </p>
      </div>
    </section>
  );
}