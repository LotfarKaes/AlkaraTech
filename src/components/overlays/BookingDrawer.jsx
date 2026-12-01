import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../ui';
import { BOOKING_SLOTS, BOOKING_TIMEZONES } from '../../lib/bookingData.js';
import { formatUsd, HOURLY_LABEL_LONG, HOURLY_RATE } from '../../lib/rates.js';
import { isValidEmail } from '../../lib/estimator.js';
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

const EMPTY_BOOK = { bname: '', bemail: '', bfocus: '' };

export function BookingDrawer({ open, onClose, onToast }) {
  const [timezone, setTimezone] = useState(BOOKING_TIMEZONES[0]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [form, setForm] = useState(EMPTY_BOOK);
  const [done, setDone] = useState(false);
  const [doneMsg, setDoneMsg] = useState('');
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    setTimezone(BOOKING_TIMEZONES[0]);
    setSelectedSlot(null);
    setForm(EMPTY_BOOK);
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

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!selectedSlot) {
        onToast?.('Pick a time slot first ⚡');
        return;
      }
      if (!form.bname.trim() || !isValidEmail(form.bemail)) {
        onToast?.('Add your name and a valid email to reserve.');
        return;
      }
      setDoneMsg(
        `Your request for ${selectedSlot} is ready for ${form.bemail.trim()}. Connect this form to a calendar service before launch to send and confirm the booking.`,
      );
      setDone(true);
    },
    [form, selectedSlot, onToast],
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
                <div className="slot-grid" id="slotGrid">
                  {BOOKING_SLOTS.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      className={cn('slot', slot.full && 'full', selectedSlot === slot.label && 'sel')}
                      disabled={slot.full}
                      tabIndex={slot.full ? -1 : undefined}
                      aria-disabled={slot.full || undefined}
                      onClick={() => setSelectedSlot(slot.label)}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </label>
            </div>

            <form className="m-form" id="bookFormEl" noValidate onSubmit={onSubmit}>
              <div className="frow">
                <label>
                  Name
                  <input
                    type="text"
                    name="bname"
                    placeholder="Ada Founder"
                    required
                    value={form.bname}
                    onChange={(e) => setForm((p) => ({ ...p, bname: e.target.value }))}
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="bemail"
                    placeholder="ada@startup.com"
                    required
                    value={form.bemail}
                    onChange={(e) => setForm((p) => ({ ...p, bemail: e.target.value }))}
                  />
                </label>
              </div>
              <label>
                What should we focus on?
                <input
                  type="text"
                  name="bfocus"
                  placeholder="Architecture review of my Lovable prototype"
                  value={form.bfocus}
                  onChange={(e) => setForm((p) => ({ ...p, bfocus: e.target.value }))}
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