import { useCallback, useMemo, useRef, useState } from 'react';
import { useUiActions } from '../../app/UiActionsProvider.jsx';
import { Button, Pill } from '../../components/ui';
import { FORM_MESSAGES } from '../../lib/formMessages.js';
import { computeEstimate, ESTIMATOR_FEATURES, isValidEmail } from '../../lib/estimator.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { EstimatorFeature } from './EstimatorFeature.jsx';

function defaultSelected() {
  return new Set(ESTIMATOR_FEATURES.filter((f) => f.defaultOn).map((f) => f.id));
}

function IconOk() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  );
}

export function EstimatorSection() {
  const [selected, setSelected] = useState(defaultSelected);
  const [email, setEmail] = useState('');
  const [showOk, setShowOk] = useState(false);
  const emailRef = useRef(null);
  const { showToast } = useUiActions();
  useScrollReveal();

  const estimate = useMemo(() => computeEstimate(selected), [selected]);

  const toggleFeature = useCallback((id) => {
    setShowOk(false);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const onSubmit = useCallback(() => {
    if (!isValidEmail(email)) {
      showToast(FORM_MESSAGES.estimatorEmail);
      emailRef.current?.focus();
      return;
    }
    setShowOk(true);
    setEmail('');
    showToast('Project review request is ready. Connect the form before launch to receive it.');
  }, [email, showToast]);

  return (
    <section className="section-pad" id="estimator" aria-labelledby="estimator-title">
      <div className="wrap">
        <div className="section-head">
          <Pill variant="violet" dot className="reveal">
            Early planning estimate · no sign-up required
          </Pill>
          <h2 id="estimator-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            MVP Scope &amp; <span className="hl-green">Timeline</span>{' '}
            <span className="hl-indigo">Estimator</span>
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            Select the features you may need to see an early delivery estimate. Your final scope, price,
            and schedule are confirmed after a project review.
          </p>
        </div>

        <div className="calc reveal" style={{ '--d': '.2s' }}>
          <div className="calc-grid">
            <div className="calc-panel glass">
              <h3>What does your MVP need?</h3>
              <p className="calc-sub">Tap the features below — estimates update live.</p>
              <div className="feat-list" role="group" aria-label="MVP feature selection">
                {ESTIMATOR_FEATURES.map((feature) => (
                  <EstimatorFeature
                    key={feature.id}
                    feature={feature}
                    on={selected.has(feature.id)}
                    onToggle={() => toggleFeature(feature.id)}
                  />
                ))}
              </div>
            </div>

            <div className="calc-readout glass card-glow-c">
              <div className="cr-row">
                <div>
                  <div className="cr-k">Estimated Delivery</div>
                  <div className="cr-v v-cyan">
                    {estimate.daysLabel}{' '}
                    <span style={{ fontSize: '.42em', color: 'var(--ink-3)' }}>DAYS</span>
                  </div>
                </div>
              </div>
              <div className="cr-row">
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div className="cr-k">Estimated Price Range</div>
                  <div className="cr-v">
                    <span className="gradtext-cy">{estimate.priceLabel}</span>
                  </div>
                  <div className="cr-note">
                    {estimate.hoursLabel} est. · {estimate.rateLabel} · confirmed after scope review
                  </div>
                </div>
              </div>
              <div className="calc-bar" aria-hidden="true">
                <i style={{ width: `${estimate.barWidth}%` }} />
              </div>
              <div className="cr-note">{estimate.featNote}</div>

              <div className="calc-lead">
                <label htmlFor="calcEmail">Request a detailed project review</label>
                <div className="in-row">
                  <input
                    ref={emailRef}
                    type="email"
                    id="calcEmail"
                    placeholder="founder@yourstartup.com"
                    required
                    aria-label="Your email address"
                    value={email}
                    onChange={(e) => {
                      setShowOk(false);
                      setEmail(e.target.value);
                    }}
                  />
                  <Button type="button" className="magnetic" shine onClick={onSubmit}>
                    Request My Review
                  </Button>
                </div>
                <div className={cnOk(showOk)} role="status">
                  <IconOk />
                  <span>
                    <b>Your request is ready.</b> Connect this form to an email or CRM service before launch
                    so AlkaraTech can receive it.
                  </span>
                </div>
                <div className="cr-note">
                  A detailed review can include a recommended stack, data plan, milestones, and written next
                  steps.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function cnOk(show) {
  return show ? 'ok-msg show' : 'ok-msg';
}