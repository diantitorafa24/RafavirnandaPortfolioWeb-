import { useEffect, useRef, useState } from 'react';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

/**
 * Batch 4 easter egg: enter the Konami code (↑↑↓↓←→←→BA) anywhere on the page
 * to toggle a fun hue-cycling "party mode" on glass surfaces.
 */
export function useKonamiMode() {
  const [active, setActive] = useState(false);
  const progressRef = useRef(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const expected = KONAMI_SEQUENCE[progressRef.current];
      const pressed = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (pressed === expected) {
        progressRef.current += 1;
        if (progressRef.current === KONAMI_SEQUENCE.length) {
          progressRef.current = 0;
          setActive((prev) => !prev);
        }
      } else {
        progressRef.current = pressed === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('konami-mode', active);
    return () => document.documentElement.classList.remove('konami-mode');
  }, [active]);

  return active;
}
