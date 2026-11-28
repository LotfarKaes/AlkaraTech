import { cn } from '../../lib/cn.js';

const VARIANT_CLASS = {
  default: '',
  violet: 'violet',
  coral: 'coral',
  emerald: 'emerald',
};

/** Eyebrow badge (mono uppercase) — used in hero and section headers. */
export function Pill({ children, variant = 'default', dot = false, className }) {
  return (
    <span className={cn('pill', VARIANT_CLASS[variant], className)}>
      {dot && <span className="dot" aria-hidden />}
      {children}
    </span>
  );
}