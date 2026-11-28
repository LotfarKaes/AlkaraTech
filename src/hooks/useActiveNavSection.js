import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const HOME_SECTIONS = ['services', 'proof', 'estimator', 'pricing', 'faq'];

/** Mirrors js/main.js scroll-spy for nav `.active` on the home page. */
export function useActiveNavSection() {
  const { pathname } = useLocation();
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    if (pathname !== '/') {
      setActiveHash('');
      return undefined;
    }

    const update = () => {
      const pos = window.scrollY + 140;
      let active = '';
      HOME_SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) active = `#${id}`;
      });
      setActiveHash(active);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  return activeHash;
}