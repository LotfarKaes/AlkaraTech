import { useCursorSpotlight } from '../../hooks/useCursorSpotlight.js';

/** Fixed mesh, orbs, grid, and cursor spotlight (global). */
export function BackgroundFx() {
  useCursorSpotlight();

  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <div className="orb orb-cyan" />
        <div className="orb orb-violet" />
        <div className="orb orb-coral" />
        <div className="orb orb-emerald" />
      </div>
      <div className="bg-fx-grid-glow" aria-hidden="true" />
      <div className="cursor-spotlight" id="cursorSpotlight" aria-hidden="true" />
    </>
  );
}