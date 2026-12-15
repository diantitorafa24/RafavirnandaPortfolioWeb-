import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Fixed full-bleed crumpled paper background paired with scroll-linked parallax
 * graph-paper grid and subtle ambient glow for both Light and Dark modes.
 */
export function ThemeBackground() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const gridY = useTransform(smoothProgress, [0, 1], ['0px', '-96px']);
  const orbTopY = useTransform(smoothProgress, [0, 1], ['-10%', '35%']);
  const orbBottomY = useTransform(smoothProgress, [0, 1], ['20%', '-25%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background transition-colors duration-700"
    >
      {/* Mobile (Portrait) */}
      <div className="md:hidden absolute inset-0">
        <img
          src="/images/bg-paper-mobile-light.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-55 dark:opacity-0 transition-opacity duration-700 ease-in-out"
        />
        <img
          src="/images/bg-paper-mobile-dark.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-50 transition-opacity duration-700 ease-in-out"
        />
      </div>

      {/* Desktop / Laptop (Landscape) */}
      <div className="hidden md:block absolute inset-0">
        <img
          src="/images/bg-paper-desktop-light.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-55 dark:opacity-0 transition-opacity duration-700 ease-in-out"
        />
        <img
          src="/images/bg-paper-desktop-dark.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-50 transition-opacity duration-700 ease-in-out"
        />
      </div>

      {/* Soft dimming veil so text and cards remain the primary focus */}
      <div className="absolute inset-0 bg-[#f4f4f2]/40 dark:bg-[#09090b]/45 transition-colors duration-700" />

      {/* Scroll-linked ambient glow orbs */}
      <motion.div
        style={{ y: orbTopY }}
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#6BE0F2]/[0.07] dark:bg-[#6BE0F2]/[0.06] blur-[110px]"
      />
      <motion.div
        style={{ y: orbBottomY }}
        className="hidden md:block absolute -bottom-24 -left-24 w-[460px] h-[460px] rounded-full bg-text-primary/[0.04] dark:bg-[#6BE0F2]/[0.045] blur-[120px]"
      />

      {/* Scroll-parallax graph-paper grid ("jaring kotak-kotak") */}
      <motion.div
        style={{ y: gridY }}
        className="absolute -inset-y-28 inset-x-0 dark:hidden"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15, 23, 42, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.055) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </motion.div>
      <motion.div
        style={{ y: gridY }}
        className="absolute -inset-y-28 inset-x-0 hidden dark:block"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </motion.div>
    </div>
  );
}
