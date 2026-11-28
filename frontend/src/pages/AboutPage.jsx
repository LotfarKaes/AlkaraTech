import { useEffect } from 'react';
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
      <AboutHero />
      <TeamSection />
      <MissionSection />
      <ContactSection />
    </>
  );
}