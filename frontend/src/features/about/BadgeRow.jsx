import { cn } from '../../lib/cn.js';

export function BadgeRow({ badges }) {
  if (!badges?.length) return null;
  return (
    <div className="badges">
      {badges.map((b) => (
        <span key={b.label} className={cn('badge', b.variant && `b-${b.variant}`)}>
          {b.label}
        </span>
      ))}
    </div>
  );
}