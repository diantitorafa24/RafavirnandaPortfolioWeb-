import { motion } from 'framer-motion';

interface SectionDividerProps {
  label?: string;
}

/**
 * Full-width aesthetic architectural section divider that draws outward on scroll.
 */
export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-7xl mx-auto px-6 md:px-12 py-2 flex items-center gap-0"
    >
      {/* Left architectural end-cap */}
      <div className="flex items-center shrink-0">
        <span className="w-2 h-2 rounded-sm rotate-45 border border-text-primary/60 bg-background" />
        <span className="w-3 h-[2px] bg-text-primary/40" />
      </div>

      {/* Left full-width line drawing outward from center */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative flex-1 h-[2px] origin-right"
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'linear-gradient(90deg, rgb(var(--text-primary) / 0.35) 0%, rgb(var(--text-primary) / 0.55) 65%, rgba(107, 224, 242, 0.85) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 -top-[2px] h-[6px] blur-[4px] opacity-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent 20%, rgba(107, 224, 242, 0.65) 100%)',
          }}
        />
      </motion.div>

      {/* Center node badge */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-text-primary/35 bg-background/95 backdrop-blur-md shadow-[0_0_20px_rgba(107,224,242,0.14)] shrink-0"
      >
        <span className="w-2 h-2 rounded-full bg-[#6BE0F2] shadow-[0_0_8px_#6BE0F2]" />
        {label && (
          <span className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-text-primary">
            {label}
          </span>
        )}
        <span className="w-2 h-2 rounded-full bg-[#6BE0F2] shadow-[0_0_8px_#6BE0F2]" />
      </motion.div>

      {/* Right full-width line drawing outward from center */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative flex-1 h-[2px] origin-left"
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'linear-gradient(90deg, rgba(107, 224, 242, 0.85) 0%, rgb(var(--text-primary) / 0.55) 35%, rgb(var(--text-primary) / 0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 -top-[2px] h-[6px] blur-[4px] opacity-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(107, 224, 242, 0.65) 0%, transparent 80%)',
          }}
        />
      </motion.div>

      {/* Right architectural end-cap */}
      <div className="flex items-center shrink-0">
        <span className="w-3 h-[2px] bg-text-primary/40" />
        <span className="w-2 h-2 rounded-sm rotate-45 border border-text-primary/60 bg-background" />
      </div>
    </motion.div>
  );
}
