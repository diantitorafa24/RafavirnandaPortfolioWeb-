import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { profileData } from '@/data/profileData';

/**
 * Full-screen intro preloader matching ryhar.my.id with brand reveal and progress bar.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 150 : 1200;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-text-primary/10 rounded-full blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative mb-4"
          >
            <BrandLogo className="w-14 h-14 shadow-lg" />
          </motion.div>

          <div className="relative overflow-hidden h-16 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-4xl md:text-5xl font-black text-text-primary tracking-tighter"
            >
              {profileData.brandName}
              <span className="text-text-secondary">.</span>
            </motion.div>
          </div>

          <div className="relative overflow-hidden h-8 mt-2 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
              className="text-sm font-bold tracking-[0.3em] uppercase text-text-secondary"
            >
              Portfolio Loading
            </motion.div>
          </div>

          <div className="mt-8 w-48 md:w-64 h-[2px] bg-text-secondary/20 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.0, ease: 'easeInOut' }}
              className="absolute inset-y-0 left-0 w-full bg-text-primary rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
