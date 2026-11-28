import { useState } from 'react';
import { Pill, Modal } from '../../components/ui';
import { PORTFOLIO_CARDS, PORTFOLIO_CASES } from '../../lib/portfolioData.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { FolioCard } from './FolioCard.jsx';

export function PortfolioSection() {
  const [caseId, setCaseId] = useState(null);
  useScrollReveal();

  const detail = caseId ? PORTFOLIO_CASES[caseId] : null;

  return (
    <>
      <section className="section-pad" id="proof" aria-labelledby="proof-title">
        <div className="wrap">
          <div className="section-head">
            <Pill variant="emerald" dot className="reveal">
              Clear examples of what we can build
            </Pill>
            <h2 id="proof-title" className="display-head reveal" style={{ '--d': '.08s' }}>
              Example Product <span className="hl-indigo">Solutions</span>
            </h2>
            <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
              These examples show the types of products AlkaraTech can create. They are illustrative
              concepts, not client claims. Your features, cost, and timeline will depend on your scope.
            </p>
          </div>

          <div className="folio-grid">
            {PORTFOLIO_CARDS.map((card) => (
              <FolioCard
                key={card.id}
                card={card}
                style={card.revealDelay ? { '--d': card.revealDelay } : undefined}
                onOpen={setCaseId}
              />
            ))}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(detail)}
        onClose={() => setCaseId(null)}
        title={detail?.title}
        labelledBy="folioTitle"
      >
        {detail && <PortfolioModalBody detail={detail} />}
      </Modal>
    </>
  );
}

function PortfolioModalBody({ detail }) {
  return (
    <>
      <Pill className="reveal">{detail.tag}</Pill>
      <p className="m-sub">{detail.intro}</p>
      <div className="badges">
        {detail.stack.map((s) => (
          <span key={s} className="badge">
            {s}
          </span>
        ))}
      </div>
      <div
        className="folio-detail-rows"
        style={{
          background: 'var(--feat-bg)',
          border: '1px solid var(--line)',
          borderRadius: 14,
          padding: '6px 16px',
          marginBottom: 18,
        }}
      >
        {detail.rows.map(([label, value]) => (
          <div key={label} className="bs-row">
            <span>{label}</span>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <p className="folio-detail-note">{detail.note}</p>
    </>
  );
}