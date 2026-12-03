import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, FieldError } from '../ui';
import { BOOKING_SLOTS, BOOKING_TIMEZONES } from '../../lib/bookingData.js';
import { BOOKING_EMPTY, validateBookingForm } from '../../lib/bookingForm.js';
import { formatUsd, HOURLY_LABEL_LONG, HOURLY_RATE } from '../../lib/rates.js';
import { IconClose } from '../../lib/icons.jsx';
import { IconFeatureCheck } from '../../features/services/ServiceIcons.jsx';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock.js';
import { cn } from '../../lib/cn.js';

function IconCard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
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

function bookingFieldId(name) {
  return `booking-${name}-error`;
}

/** Side drawer: pick a slot and submit a strategy-call request (demo until calendar API is connected). */
export function BookingDrawer({ open, onClose, onToast }) {
  const [timezone, setTimezone] = useState(BOOKING_TIMEZONES[0]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formValues, setFormValues] = useState(BOOKING_EMPTY);
  const [formErrors, setFormErrors] = useState({});
  const [formBanner, setFormBanner] = useState(null);
  const [done, setDone] = useState(false);
  const [doneMsg, setDoneMsg] = useState('');
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    setTimezone(BOOKING_TIMEZONES[0]);
    setSelectedSlot(null);
    setFormValues(BOOKING_EMPTY);
    setFormErrors({});
    setFormBanner(null);
    setDone(false);
    setDoneMsg('');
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

  const updateField = useCallback((fieldName, value) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    setFormBanner(null);
    setFormErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  }, []);

  const onSelectSlot = useCallback((slotLabel) => {
    setSelectedSlot(slotLabel);
    setFormBanner(null);
    setFormErrors((prev) => {
      if (!prev.slot) return prev;
      const next = { ...prev };
      delete next.slot;
      return next;
    });
  }, []);

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const { errors, banner } = validateBookingForm(formValues, selectedSlot);
      setFormErrors(errors);
      if (banner) {
        setFormBanner({ type: 'error', text: banner });
        onToast?.(banner);
        return;
      }
      setFormBanner(null);
      setDoneMsg(
        `Your request for ${selectedSlot} is ready for ${formValues.customerEmail.trim()}. Connect this form to a calendar service before launch to send and confirm the booking.`,
      );
      setDone(true);
    },
    [formValues, selectedSlot, onToast],
  );

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`drawer${open ? ' open' : ''}`}
      id="bookingDrawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookTitle"
      aria-hidden={!open}
    >
      <button type="button" className="drawer-bg" aria-label="Close booking drawer" onClick={onClose} tabIndex={open ? 0 : -1} />
      <div className="drawer-panel glass">
        <div className="drawer-head">
          <h3 id="bookTitle">Book a Strategy Call</h3>
          <button type="button" className="modal-x" aria-label="Close booking drawer" onClick={onClose} style={{ position: 'static' }}>
            <IconClose />
          </button>
        </div>

        {!done ? (
          <div className="drawer-body" id="bookFlow">
            <div className="booking-summary">
              <div className="bs-row">
                <span>SESSION</span>
                <b>1-Hour Founder Strategy &amp; Tech Audit</b>
              </div>
              <div className="bs-row">
                <span>INCLUDES</span>
                <b>Project review · technology guidance · written next steps</b>
              </div>
              <div className="bs-row">
                <span>FORMAT</span>
                <b>Remote video call · recording available</b>
              </div>
              <div className="bs-row bs-total">
                <span>PRICE</span>
                <b>
                  {formatUsd(HOURLY_RATE)} · {HOURLY_LABEL_LONG}
                </b>
              </div>
            </div>

            <div>
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '.64rem',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-3)',
                }}
              >
                Pick a time zone
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'var(--input-bg)',
                    border: '1px solid var(--line-2)',
                    color: 'var(--ink)',
                    fontSize: '.9rem',
                  }}
                >
                  {BOOKING_TIMEZONES.map((tz) => (
                    <option key={tz}>{tz}</option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '.64rem',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-3)',
                }}
              >
                Pick your slot — this week
                <div
                  className="slot-grid"
                  id="slotGrid"
                  aria-invalid={formErrors.slot ? true : undefined}
                  aria-describedby={formErrors.slot ? bookingFieldId('slot') : undefined}
                >
                  {BOOKING_SLOTS.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      className={cn('slot', slot.full && 'full', selectedSlot === slot.label && 'sel')}
                      disabled={slot.full}
                      tabIndex={slot.full ? -1 : undefined}
                      aria-disabled={slot.full || undefined}
                      onClick={() => onSelectSlot(slot.label)}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
                {formErrors.slot && (
                  <FieldError id={bookingFieldId('slot')} message="Choose an available time slot." />
                )}
              </label>
            </div>

            <form className="m-form" id="bookFormEl" noValidate onSubmit={onSubmit}>
              {formBanner && (
                <div
                  className={`contact-form-status ${formBanner.type}`}
                  role={formBanner.type === 'error' ? 'alert' : 'status'}
                >
                  {formBanner.text}
                </div>
              )}
              <div className="frow">
                <label>
                  Name
                  <input
                    type="text"
                    name="customerName"
                    placeholder="Ada Founder"
                    required
                    value={formValues.customerName}
                    aria-invalid={formErrors.customerName ? true : undefined}
                    aria-describedby={formErrors.customerName ? bookingFieldId('customerName') : undefined}
                    onChange={(e) => updateField('customerName', e.target.value)}
                  />
                  {formErrors.customerName && (
                    <FieldError id={bookingFieldId('customerName')} message="Please enter your name." />
                  )}
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="customerEmail"
                    placeholder="ada@startup.com"
                    required
                    value={formValues.customerEmail}
                    aria-invalid={formErrors.customerEmail ? true : undefined}
                    aria-describedby={formErrors.customerEmail ? bookingFieldId('customerEmail') : undefined}
                    onChange={(e) => updateField('customerEmail', e.target.value)}
                  />
                  {formErrors.customerEmail === 'invalid' && (
                    <FieldError
                      id={bookingFieldId('customerEmail')}
                      message="That email looks off — please check the spelling and try again."
                    />
                  )}
                  {formErrors.customerEmail === 'required' && (
                    <FieldError id={bookingFieldId('customerEmail')} message="Please enter your email address." />
                  )}
                </label>
              </div>
              <label>
                What should we focus on?
                <input
                  type="text"
                  name="sessionFocus"
                  placeholder="Architecture review of my Lovable prototype"
                  value={formValues.sessionFocus}
                  onChange={(e) => updateField('sessionFocus', e.target.value)}
                />
              </label>
              <button className="pay-btn magnetic" type="submit" id="payBtn">
                <IconCard />
                Request This Time
              </button>
              <div className="trust-mini">
                <span>
                  <IconFeatureCheck />
                  Booking system must be connected before launch
                </span>
                <span>
                  <IconFeatureCheck />
                  Free reschedule
                </span>
                <span>
                  <IconFeatureCheck />
                  Recording included
                </span>
              </div>
            </form>
          </div>
        ) : (
          <div className="drawer-body m-done show" id="bookDone" style={{ display: 'flex' }}>
            <div className="done-ico">
              <IconDone />
            </div>
            <h3>Time Request Ready</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: '.92rem' }} id="bookDoneMsg">
              {doneMsg}
            </p>
            <Button variant="outline" type="button" onClick={onClose}>
              Done
            </Button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}