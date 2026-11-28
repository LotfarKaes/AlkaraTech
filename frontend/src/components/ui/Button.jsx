import { cn } from '../../lib/cn.js';

const VARIANTS = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
  violet: 'btn-violet',
};

const SIZES = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

/**
 * AlkaraTech button — maps to `.btn` styles from the static site.
 *
 * @example
 * <Button variant="primary" size="sm" iconLeft={<IconWarn />}>Book call</Button>
 */
export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  block = false,
  shine = false,
  iconLeft,
  iconRight,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'btn',
        VARIANTS[variant],
        SIZES[size],
        block && 'btn-block',
        className,
      )}
      {...props}
    >
      {shine && (
        <span className="shine" aria-hidden>
          <span />
        </span>
      )}
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}