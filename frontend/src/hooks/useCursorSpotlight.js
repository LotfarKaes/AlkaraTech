import { useEffect } from 'react';

/** Site-wide cursor light + grid glow (ported from js/main.js). */
export function useCursorSpotlight() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover)').matches;
    if (reduceMotion || !finePointer) return undefined;

    const root = document.documentElement;
    let glowPending = false;
    let gx = 0;
    let gy = 0;

    const paintGlow = () => {
      glowPending = false;
      root.style.setProperty('--mx', `${gx}px`);
      root.style.setProperty('--my', `${gy}px`);
    };

    const onMove = (e) => {
      gx = e.clientX;
      gy = e.clientY;
      document.body.classList.add('has-pointer');
      if (!glowPending) {
        glowPending = true;
        requestAnimationFrame(paintGlow);
      }
    };

    const onLeave = () => {
      document.body.classList.remove('has-pointer');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    root.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('has-pointer');
    };
  }, []);
}