import { useEffect, useState } from 'react';

/**
 * Mirrors js/main.js navbar behaviour: "scrolled" glass + hide when scrolling down.
 */
export function useNavbarScroll({ hideAfter = 340 } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const bodyLocked = document.body.classList.contains('modal-open');
      if (y > lastY && y > hideAfter && !bodyLocked) setHidden(true);
      else setHidden(false);

      lastY = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hideAfter]);

  return { scrolled, hidden };
}