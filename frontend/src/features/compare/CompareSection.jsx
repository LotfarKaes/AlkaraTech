import { ActionButton, Pill } from '../../components/ui';
import { COMPARE_ROWS } from '../../lib/compareData.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

function IconYes() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function CompareSection() {
  useScrollReveal();

  return (
    <section className="section-pad" id="compare" aria-labelledby="compare-title">
      <div className="wrap">
        <div className="section-head">
          <Pill dot className="reveal">
            A focused way to build
          </Pill>
          <h2 id="compare-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Why Founders Choose <span className="hl-amber">AlkaraTech</span>
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            AlkaraTech offers direct communication, a clear written scope, practical technology choices,
            and full ownership of the finished work.
          </p>
        </div>

        <div className="cmp-wrap reveal" style={{ '--d': '.2s' }}>
          <table className="cmp">
            <thead>
              <tr>
                <th scope="col">Compare</th>
                <th scope="col">Large Agency Model</th>
                <th scope="col">Independent Contractor Model</th>
                <th scope="col" className="us">
                  <span className="th-chip">
                    AlkaraTech <i>Focused Partner</i>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.id}>
                  <th scope="row">
                    {row.label}
                    <span className="row-sub">{row.sub}</span>
                  </th>
                  <td>{row.agency}</td>
                  <td>{row.contractor}</td>
                  <td className="us">
                    <span className="cell-ico yes">
                      <IconYes />
                      {row.us}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} style={{ color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', fontSize: '.74rem' }}>
                  The right delivery model depends on your scope, budget, and internal team.
                </td>
                <td className="us">
                  <ActionButton variant="primary" size="sm" shine className="magnetic">
                    Discuss Your Project
                  </ActionButton>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="cmp-scroll-hint" aria-hidden="true">
          ← SWIPE TABLE TO COMPARE →
        </p>
      </div>
    </section>
  );
}