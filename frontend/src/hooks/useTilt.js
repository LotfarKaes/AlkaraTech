import { useEffect } from 'react';

/** 3D tilt + glare on a card (hero dashboard). */
export function useTilt(ref) {
  useEffect(() => {
    const card = ref.current;
    if (!card) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover)').matches;
    if (reduceMotion || !finePointer) return undefined;

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (py - 0.5) * -5;
      const ry = (px - 0.5) * 6;
      card.classList.add('is-glare-active');
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      card.style.setProperty('--gx', `${px * 100}%`);
      card.style.setProperty('--gy', `${py * 100}%`);
    };

    const onLeave = () => {
      card.classList.remove('is-glare-active');
      card.style.transform = '';
    };

    card.classList.add('tilt');
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
    return () => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    };
  }, [ref]);
}