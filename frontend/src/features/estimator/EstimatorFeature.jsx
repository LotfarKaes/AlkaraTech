import { cn } from '../../lib/cn.js';

function IconTick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function EstimatorFeature({ feature, on, onToggle }) {
  return (
    <button
      type="button"
      className={cn('feat', on && 'on')}
      aria-pressed={on}
      onClick={onToggle}
    >
      <span className="tick2">
        <IconTick />
      </span>
      <span className="f-main">
        <b>{feature.title}</b>
        <span>{feature.sub}</span>
      </span>
      <span className="f-meta">
        <b>+{feature.days} days</b>
        {feature.meta}
      </span>
    </button>
  );
}