import { useRef } from 'react';
import { cn } from '../../lib/cn.js';
import { useTilt } from '../../hooks/useTilt.js';

/** Glass card with optional tilt + glare (about profile / team / principles). */
export function TiltCard({ as: Tag = 'article', className, children, style, ...rest }) {
  const ref = useRef(null);
  useTilt(ref);

  return (
    <Tag ref={ref} className={cn('tilt', className)} style={style} {...rest}>
      <div className="tilt-glare" aria-hidden />
      {children}
    </Tag>
  );
}