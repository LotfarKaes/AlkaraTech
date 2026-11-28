import { cn } from '../../lib/cn.js';

const GLOW_CLASS = {
  c: 'card-glow-c',
  v: 'card-glow-v',
  e: 'card-glow-e',
  o: 'card-glow-o',
};

/**
 * Glassmorphism surface — optional hover lift and gradient border glow.
 */
export function GlassCard({
  children,
  className,
  as: Tag = 'div',
  hoverLift = false,
  glow,
  ...props
}) {
  return (
    <Tag
      className={cn(
        'glass',
        hoverLift && 'hover-lift',
        glow && GLOW_CLASS[glow],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}