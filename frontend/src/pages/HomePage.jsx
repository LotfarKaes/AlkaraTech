import { useEffect } from 'react';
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

export function HomePage() {
  useScrollReveal();
  useHashScroll();

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
  }, []);

  return (
    <>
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