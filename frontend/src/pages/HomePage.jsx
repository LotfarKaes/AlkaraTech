import { useEffect } from 'react';
import { HeroSection } from '../features/hero/HeroSection.jsx';
import { ServicesSection } from '../features/services';
import { PortfolioSection } from '../features/portfolio';
import { EstimatorSection } from '../features/estimator';
import { PricingSection } from '../features/pricing';
import { SectionAnchors } from '../features/home/SectionAnchors.jsx';
import { UiKitShowcase } from '../features/home/UiKitShowcase.jsx';
import { useHashScroll } from '../hooks/useHashScroll.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

/** Home — hero (Step 5); more sections in Steps 6–7. */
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
      <SectionAnchors />
      <UiKitShowcase />
    </>
  );
}