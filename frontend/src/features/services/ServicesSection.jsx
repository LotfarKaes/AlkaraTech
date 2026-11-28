import { useCallback, useRef, useState } from 'react';
import { Pill } from '../../components/ui';
import { SERVICE_TABS } from '../../lib/servicesData.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useTiltGroup } from '../../hooks/useTiltGroup.js';
import { ServiceCard } from './ServiceCard.jsx';
import { SERVICE_TAB_ICONS } from './ServiceIcons.jsx';

export function ServicesSection() {
  const [activeKey, setActiveKey] = useState('launch');
  const panelsRef = useRef(null);
  useScrollReveal();
  useTiltGroup(panelsRef, activeKey);

  const activateTab = useCallback((key) => {
    setActiveKey(key);
  }, []);

  const onKeyDown = useCallback(
    (e, index) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const last = SERVICE_TABS.length - 1;
      let next = index;
      if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
      if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = last;
      setActiveKey(SERVICE_TABS[next].key);
      document.getElementById(SERVICE_TABS[next].tabId)?.focus();
    },
    [],
  );

  return (
    <section className="section-pad" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <Pill dot className="reveal">
            Four ways we can help
          </Pill>
          <h2 id="services-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Software Support from <span className="hl-indigo">First Idea to Growth</span>
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            Whether you are starting with an idea or improving a live product, AlkaraTech can help you
            plan, build, launch, and grow it.
          </p>
        </div>

        <div className="tabs-wrap reveal" style={{ '--d': '.2s' }}>
          <div className="tab-bar" role="tablist" aria-label="Service pillars">
            {SERVICE_TABS.map((tab, index) => {
              const TabIcon = SERVICE_TAB_ICONS[tab.key];
              const isActive = activeKey === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  className={`tab-btn${isActive ? ' active' : ''}`}
                  role="tab"
                  id={tab.tabId}
                  aria-selected={isActive}
                  aria-controls={tab.panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => activateTab(tab.key)}
                  onKeyDown={(e) => onKeyDown(e, index)}
                >
                  <span className="tab-ind" aria-hidden />
                  <span className="tab-num">{tab.num}</span>
                  <TabIcon />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="tab-panels" ref={panelsRef}>
            {SERVICE_TABS.map((tab) => {
              const isActive = activeKey === tab.key;
              return (
                <div
                  key={tab.key}
                  className={`tpanel${isActive ? ' active' : ''}`}
                  id={tab.panelId}
                  role="tabpanel"
                  aria-labelledby={tab.tabId}
                  hidden={isActive ? undefined : true}
                >
                  <div className="tpanel-head">
                    <h3>{tab.title}</h3>
                    <p>{tab.summary}</p>
                  </div>
                  <div className={`svc-grid${tab.cols3 ? ' cols-3' : ''}`}>
                    {tab.cards.map((card) => (
                      <ServiceCard key={card.id} card={card} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}