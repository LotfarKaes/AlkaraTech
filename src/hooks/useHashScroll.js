import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scroll to top on route change; smooth-scroll to `#id` when the URL has a hash. */
export function useHashScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (!el) return undefined;
      const t = window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => window.clearTimeout(t);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.getElementById('top')?.focus({ preventScroll: true });
    return undefined;
  }, [pathname, hash]);
}

/** Call when clicking a nav link to the page you are already on (e.g. About → About). */
export function scrollToPageTop(behavior = 'smooth') {
  window.scrollTo({ top: 0, left: 0, behavior });
  document.getElementById('top')?.focus({ preventScroll: true });
}