import { memo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { techStackData } from '@/data/techStackData';

/**
 * Batch 4: infinite tech marquee strip (two opposing rows).
 * Pauses on hover, static under prefers-reduced-motion (CSS handles it).
 */
const ROW_ICON_COUNT = 18;

function renderMiniIcon(index: number) {
  /* Simple monogram chip instead of importing the full icon map — keeps this
     component light; the full iconography lives in the grid above. */
  const item = techStackData[index % techStackData.length];
  return (
    <span
      key={`${item.id}-${index}`}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-shard text-xs font-bold text-text-primary whitespace-nowrap"
      title={item.name}
    >
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: 'var(--glow)' }}
      />
      {item.name}
    </span>
  );
}

const MarqueeRow = memo(function MarqueeRow({ reverse }: { reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex items-center gap-3 whitespace-nowrap ${
          reverse ? 'animate-infinite-scroll-reverse' : 'animate-infinite-scroll'
        }`}
        style={{ animationDuration: '42s' }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-3" aria-hidden={dup === 1}>
            {Array.from({ length: ROW_ICON_COUNT }, (_, i) => renderMiniIcon(i + (reverse ? 9 : 0)))}
          </div>
        ))}
      </div>
    </div>
  );
});

export function TechMarquee() {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="mt-16"
      aria-hidden="true"
    >
      <p className="text-center text-[11px] font-mono uppercase tracking-widest text-text-secondary mb-3">
        {t('Familiar tools, always shipping', 'Familiar tools, always shipping')}
      </p>
      <MarqueeRow />
      <MarqueeRow reverse />
    </motion.div>
  );
}
