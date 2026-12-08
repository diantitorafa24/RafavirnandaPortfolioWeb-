import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  className?: string;
}

/**
 * Left-aligned editorial section header matching the clean monochrome layout.
 */
export function SectionHeader({ eyebrow, title, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-12 md:mb-16 w-full text-left', className)}>
      <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
        {title}
      </h2>
    </div>
  );
}
