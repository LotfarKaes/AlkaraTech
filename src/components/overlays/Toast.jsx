import { createPortal } from 'react-dom';

function IconToast() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  );
}

export function Toast({ message, visible }) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className={`toast${visible && message ? ' show' : ''}`} role="status" aria-live="polite">
      <IconToast />
      <span>{message || 'Done'}</span>
    </div>,
    document.body,
  );
}