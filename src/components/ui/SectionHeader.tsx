import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ScrambleText } from './ScrambleText';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  className?: string;
}

/**
 * Left-aligned editorial section header with GPU-composited reveal and animated accent underline.
 */
export function SectionHeader({ eyebrow, title, className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn('mb-16 md:mb-24 w-full text-left', className)}
    >
      <h2 className="font-mono text-xs sm:text-sm font-medium tracking-[0.25em] text-text-secondary uppercase mb-3">
        {eyebrow}
      </h2>
      <h3 className="text-4xl md:text-5xl lg:text-6xl font-medium text-text-primary tracking-tight">
        <ScrambleText key={title} text={title} />
      </h3>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
        className="mt-4 h-[2px] w-20 origin-left rounded-full bg-gradient-to-r from-[#6BE0F2] to-text-primary/40"
      />
    </motion.div>
  );
}
