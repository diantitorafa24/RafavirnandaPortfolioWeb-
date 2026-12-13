import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Subtle top-of-viewport reading progress indicator.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#6BE0F2] via-text-primary to-[#6BE0F2] pointer-events-none"
    />
  );
}
