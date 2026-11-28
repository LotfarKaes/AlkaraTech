import { useEffect } from 'react';

const REVEAL_SELECTOR = '.reveal, .reveal-l, .reveal-r, .reveal-z';

/** Adds `.in` when elements scroll into view (matches static IntersectionObserver). */
export function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(REVEAL_SELECTOR);
    if (!els.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    els.forEach((el) => {
      io.observe(el);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add('in');
      }
    });

    return () => io.disconnect();
  }, []);
}