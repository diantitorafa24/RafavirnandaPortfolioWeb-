import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ScrambleText } from './ScrambleText';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  className?: string;
}

/**
 * Left-aligned editorial section header with blur-reveal animation matching ryhar.my.id.
 */
export function SectionHeader({ eyebrow, title, className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)', y: -40, scale: 0.95 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={cn('mb-16 md:mb-24 w-full text-left', className)}
    >
      <h2 className="font-mono text-xs sm:text-sm font-medium tracking-[0.25em] text-text-secondary uppercase mb-3">
        {eyebrow}
      </h2>
      <h3 className="text-4xl md:text-5xl lg:text-6xl font-medium text-text-primary tracking-tight">
        <ScrambleText key={title} text={title} />
      </h3>
    </motion.div>
  );
}
