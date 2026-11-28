import { useEffect } from 'react';
import { PageMeta } from '../components/seo/PageMeta.jsx';
import { PAGE_SEO } from '../lib/seo.js';
import {
  AboutHero,
  ContactSection,
  MissionSection,
  TeamSection,
} from '../features/about';
import { useHashScroll } from '../hooks/useHashScroll.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

export function AboutPage() {
  useScrollReveal();
  useHashScroll();

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
  }, []);

  return (
    <>
      <PageMeta config={PAGE_SEO.about} />
      <AboutHero />
      <TeamSection />
      <MissionSection />
      <ContactSection />
    </>
  );
}