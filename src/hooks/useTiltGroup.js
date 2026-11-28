import { useEffect } from 'react';

/** Attach tilt/glare to every `.tilt` inside a container (e.g. after tab switch). */
export function useTiltGroup(containerRef, activeKey) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover)').matches;
    if (reduceMotion || !finePointer) return undefined;

    const cards = root.querySelectorAll('.tilt');
    const cleanups = [];

    cards.forEach((card) => {
      if (!card.querySelector('.tilt-glare')) {
        const glare = document.createElement('div');
        glare.className = 'tilt-glare';
        glare.setAttribute('aria-hidden', 'true');
        card.appendChild(glare);
      }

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

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        card.style.transform = '';
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [containerRef, activeKey]);
}