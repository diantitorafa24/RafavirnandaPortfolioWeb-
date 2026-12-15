import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

interface HeroHeadlineProps {
  shortName: string;
}

/** Staggered word-reveal headline ("Halo, saya Rafavirnanda"). */
export function HeroHeadline({ shortName }: HeroHeadlineProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const headlineWords = useMemo(
    () => t('Halo, saya', "Hi, I'm").split(' '),
    [t]
  );
  const wordReveal = useRef<HTMLSpanElement | null>(null);
  const [revealKey, setRevealKey] = useState(0);
  const revealedRef = useRef(false);

  useEffect(() => {
    const el = wordReveal.current;
    if (!el || revealedRef.current) return;
    if (prefersReducedMotion) {
      revealedRef.current = true;
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealKey((k) => k + 1);
          revealedRef.current = true;
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
          <div>
            <h1 className="text-text-primary text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight leading-tight">
              <span ref={wordReveal} className="inline">
                {headlineWords.map((word, i) => (
                  <motion.span
                    key={`${revealKey}-${i}`}
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.15 + i * 0.12,
                      ease: 'easeOut',
                    }}
                    className="inline-block will-change-transform"
                  >
                    {word}
                    {i < headlineWords.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                ))}
              </span>{' '}
              <span className="font-medium bg-gradient-to-r from-[#17171a] to-[#5c5c66] dark:from-[#ededec] dark:to-[#9a9aa0] bg-clip-text text-transparent">
                {shortName}
              </span>
            </h1>
          </div>
  );
}

