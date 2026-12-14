/**
 * Full-page film grain overlay (subtle static noise via SVG feTurbulence).
 * Purely decorative — pointer-events none, respects nothing animated (static texture).
 */
export function GrainOverlay() {
  return <div aria-hidden="true" className="grain-overlay" />;
}
