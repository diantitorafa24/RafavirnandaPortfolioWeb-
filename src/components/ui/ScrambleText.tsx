import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Frames each character keeps scrambling before locking in. */
  duration?: number;
  /** Stagger between consecutive characters (frames). */
  stagger?: number;
}

/**
 * Terminal-style "decode" effect: characters cycle through random glyphs and
 * lock into the real text one by one when the element scrolls into view.
 * Falls back to plain text when `prefers-reduced-motion` is set.
 */
export function ScrambleText({ text, className, duration = 22, stagger = 2.5 }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [output, setOutput] = useState(text);
  const startRef = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(text);
      return;
    }

    let raf = 0;
    let observer: IntersectionObserver | null = null;
    let done = false;

    const runScramble = () => {
      if (done) return;
      done = true;
      const chars = text.split('');
      const starts = chars.map((_, i) => i * stagger);
      const ends = chars.map((_, i) => starts[i] + duration);

      const step = () => {
        const frame = startRef.current++;
        let allDone = true;
        const next = chars.map((char, i) => {
          if (char === ' ') return ' ';
          if (frame >= ends[i]) return char;
          allDone = false;
          if (frame < starts[i]) return '\u00A0';
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        setOutput(next.join(''));
        if (!allDone) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runScramble();
          observer?.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, duration, stagger]);

  return (
    <span ref={ref} className={cn('inline-block', className)} aria-label={text}>
      {output}
    </span>
  );
}
