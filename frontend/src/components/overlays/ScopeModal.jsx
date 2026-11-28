import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../ui';
import { IconArrowRight, IconClose } from '../../lib/icons.jsx';
import {
  SCOPE_EMPTY,
  SCOPE_SERVICES,
  SCOPE_STACKS,
  validateScopeForm,
} from '../../lib/scopeForm.js';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock.js';

function IconLock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function IconDone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ScopeFormFields({ values, onChange }) {
  const set = (name) => (e) => onChange((prev) => ({ ...prev, [name]: e.target.value }));

  return (
    <>
      <div className="frow">
        <label>
          Your name
          <input type="text" name="name" placeholder="Ada Founder" required value={values.name} onChange={set('name')} />
        </label>
        <label>
          Work email
          <input
            type="email"
            name="email"
            placeholder="ada@startup.com"
            required
            value={values.email}
            onChange={set('email')}
          />
        </label>
      </div>
      <label>
        What are you building?
        <input
          type="text"
          name="idea"
          placeholder="e.g. AI-powered CRM for wedding photographers"
          required
          value={values.idea}
          onChange={set('idea')}
        />
      </label>
      <div className="frow">
        <label>
          Service
          <select name="service" value={values.service} onChange={set('service')}>
            {SCOPE_SERVICES.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          Target stack
          <select name="stack" value={values.stack} onChange={set('stack')}>
            {SCOPE_STACKS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Anything else? (scope, deadlines, existing code…)
        <textarea
          name="notes"
          placeholder="I have a Lovable prototype and 300 waitlist signups…"
          value={values.notes}
          onChange={set('notes')}
        />
      </label>
      <Button type="submit" variant="primary" size="lg" block shine className="magnetic" iconRight={<IconArrowRight />}>
        Send Project Details
      </Button>
      <span className="m-note">
        <IconLock />
        Your information is used only to review your enquiry · NDA available on request
      </span>
    </>
  );
}

export function ScopeModal({ open, onClose, onToast }) {
  const [values, setValues] = useState(SCOPE_EMPTY);
  const [done, setDone] = useState(false);
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    setValues(SCOPE_EMPTY);
    setDone(false);
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const err = validateScopeForm(values);
      if (err) {
        onToast?.(err);
        return;
      }
      setDone(true);
    },
    [values, onToast],
  );

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`modal${open ? ' open' : ''}`}
      id="scopeModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scopeTitle"
      aria-hidden={!open}
    >
      <button type="button" className="modal-bg" aria-label="Close dialog" onClick={onClose} tabIndex={open ? 0 : -1} />
      <div className="modal-card glass">
        <button type="button" className="modal-x" aria-label="Close dialog" onClick={onClose}>
          <IconClose />
        </button>

        {!done ? (
          <div id="scopeForm">
            <h3 id="scopeTitle">Tell Us About Your Project</h3>
            <p className="m-sub">
              Share the main goal, current stage, and features you need. AlkaraTech will use this
              information to prepare for your project review.
            </p>
            <form className="m-form" id="scopeFormEl" noValidate onSubmit={onSubmit}>
              <ScopeFormFields values={values} onChange={setValues} />
            </form>
          </div>
        ) : (
          <div className="m-done show" id="scopeDone">
            <div className="done-ico">
              <IconDone />
            </div>
            <h3>Project Details Ready</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: '.92rem' }}>
              This demo form is not connected to an email service yet. Add your form provider before
              launch so AlkaraTech can receive project enquiries.
            </p>
            <Button variant="outline" type="button" onClick={onClose}>
              Back to the site
            </Button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}