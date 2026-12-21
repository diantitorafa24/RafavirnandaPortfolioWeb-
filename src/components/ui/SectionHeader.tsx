import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/**
 * Centered clean section header with vibrant orange accent underline matching rdtyadw.net.
 */
export function SectionHeader({ eyebrow, title, subtitle, className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={cn('mb-12 md:mb-14 w-full text-center', className)}
    >
      {eyebrow && (
        <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#F97316] uppercase mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B1D39] dark:text-white tracking-tight">
        {title}
      </h2>
      <div aria-hidden="true" className="mt-3 mx-auto h-[3px] w-12 rounded-full bg-[#F97316]" />
      {subtitle && (
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-text-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
