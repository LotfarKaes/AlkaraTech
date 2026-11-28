import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pill } from '../../components/ui';
import { useUiActions } from '../../app/UiActionsProvider.jsx';
import { FAQ_ITEMS } from '../../lib/faqData.jsx';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { FaqItem } from './FaqItem.jsx';

export function FaqSection() {
  const [openId, setOpenId] = useState(null);
  const { openBooking } = useUiActions();
  useScrollReveal();

  const toggle = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section className="section-pad" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="section-head">
          <Pill dot className="reveal">
            Clear answers for founders
          </Pill>
          <h2 id="faq-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Frequently Asked <span className="hl-green">Questions</span>
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            Here are simple answers to the questions founders often ask before starting a software project.
          </p>
        </div>

        <div className="faq-wrap reveal" style={{ '--d': '.2s' }} id="faqWrap">
          {FAQ_ITEMS.map((item) => (
            <FaqItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              open={openId === item.id}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </div>

        <p className="faq-cta reveal">
          Still deciding? <Link to="/#estimator">Try the estimator</Link> or{' '}
          <button type="button" className="faq-link" onClick={openBooking}>
            book a strategy call
          </button>{' '}
          to discuss the best next step.
        </p>
      </div>
    </section>
  );
}