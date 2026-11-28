import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { IconClose } from '../../lib/icons.jsx';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock.js';

/**
 * Modal shell (no form yet) — full booking/scope content arrives in Step 9.
 */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  labelledBy,
  describedBy,
  closeLabel = 'Close dialog',
}) {
  const fallbackId = useId().replace(/:/g, '');
  const titleId = labelledBy || `modal-title-${fallbackId}`;
  const closeRef = useRef(null);
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`modal${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={describedBy}
    >
      <button type="button" className="modal-bg" aria-label={closeLabel} onClick={onClose} tabIndex={open ? 0 : -1} />
      <div className="modal-card glass">
        <button
          ref={closeRef}
          type="button"
          className="modal-x"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <IconClose />
        </button>
        {title && <h3 id={titleId}>{title}</h3>}
        {subtitle && <p className="m-sub">{subtitle}</p>}
        {children}
      </div>
    </div>,
    document.body,
  );
}