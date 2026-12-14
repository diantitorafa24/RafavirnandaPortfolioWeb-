import { useCallback, useRef } from 'react';

/**
 * Magnetic effect: element gently follows the cursor while hovered.
 * Sets --mag-x / --mag-y (px offsets) — pair with `.magnetic` in globals.css.
 * Disabled on touch (coarse pointer) and prefers-reduced-motion.
 */
export function useMagnetic(strength = 0.25) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const isDisabled = useCallback(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    );
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLAnchorElement>) => {
      const el = ref.current;
      if (!el || e.pointerType !== 'mouse' || isDisabled()) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      el.style.setProperty('--mag-x', `${dx * strength}px`);
      el.style.setProperty('--mag-y', `${dy * strength}px`);
    },
    [isDisabled, strength]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
