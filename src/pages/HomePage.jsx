import { useEffect } from 'react';
import { JsonLd } from '../components/seo/JsonLd.jsx';
import { PageMeta } from '../components/seo/PageMeta.jsx';
import { CompareSection } from '../features/compare/CompareSection.jsx';
import { EstimatorSection } from '../features/estimator';
import { FaqSection } from '../features/faq/FaqSection.jsx';
import { FinalCtaSection } from '../features/home/FinalCtaSection.jsx';
import { HeroSection } from '../features/hero/HeroSection.jsx';
import { PortfolioSection } from '../features/portfolio';
import { PricingSection } from '../features/pricing';
import { ServicesSection } from '../features/services';
import { useHashScroll } from '../hooks/useHashScroll.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { PAGE_SEO } from '../lib/seo.js';
import { HOME_STRUCTURED_DATA } from '../lib/structuredData.js';

export function HomePage() {
  useScrollReveal();
  useHashScroll();

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
  }, []);

  return (
    <>
      <PageMeta config={PAGE_SEO.home} />
      <JsonLd data={HOME_STRUCTURED_DATA} />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <EstimatorSection />
      <PricingSection />
      <CompareSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}