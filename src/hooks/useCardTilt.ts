import { useCallback, useRef } from 'react';

/**
 * 3D tilt + spotlight spotlight effect driven by CSS custom properties.
 * - Sets --tilt-x / --tilt-y (rotation) and --spot-x / --spot-y / --spot-o (spotlight position).
 * - Automatically disabled on touch (coarse pointer) and prefers-reduced-motion.
 * Pair with `.tilt-card` (transform) and `.spotlight-glow` (overlay) in globals.css.
 */
export function useCardTilt(maxTilt = 7) {
  const ref = useRef<HTMLDivElement | null>(null);

  const isDisabled = useCallback(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    );
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el || e.pointerType !== 'mouse' || isDisabled()) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      el.style.setProperty('--tilt-x', `${(0.5 - py) * maxTilt}deg`);
      el.style.setProperty('--tilt-y', `${(px - 0.5) * maxTilt}deg`);
      el.style.setProperty('--spot-x', `${px * 100}%`);
      el.style.setProperty('--spot-y', `${py * 100}%`);
      el.style.setProperty('--spot-o', '1');
    },
    [isDisabled, maxTilt]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--spot-o', '0');
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
