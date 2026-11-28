import { useEffect } from 'react';

/** Adds `modal-open` on body — same class the static site uses for scroll lock. */
export function useBodyScrollLock(locked) {
  useEffect(() => {
    document.body.classList.toggle('modal-open', locked);
    return () => document.body.classList.remove('modal-open');
  }, [locked]);
}