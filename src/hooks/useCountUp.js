import { useEffect, useRef, useState } from 'react';

/** Animate `.count` when dashboard scrolls into view. */
export function useCountUp(target, { suffix = '', duration = 1600 } = {}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState('0');
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || ran.current) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const run = () => {
      ran.current = true;
      if (reduceMotion) {
        setDisplay(`${target}${suffix}`);
        return;
      }
      let t0 = null;
      const step = (ts) => {
        if (!t0) t0 = ts;
        const p = Math.min((ts - t0) / duration, 1);
        const eased = 1 - (1 - p) ** 3;
        setDisplay(`${Math.round(target * eased)}${suffix}`);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, suffix, duration]);

  return { ref, display };
}