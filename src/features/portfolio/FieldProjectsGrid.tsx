import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, ChevronDown, MapPin, Server } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { FieldProjectItem } from '@/data/fieldProjectsData';

interface FieldProjectsGridProps {
  items: FieldProjectItem[];
}

/**
 * 4-column expandable infrastructure & field project cards inspired by clean NOC portfolios.
 */
export function FieldProjectsGrid({ items }: FieldProjectsGridProps) {
  const { lang, t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (items.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-10 text-center text-sm text-text-secondary">
        {t('Belum ada proyek lapangan tercatat.', 'No field projects recorded yet.')}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
      {items.map((item, idx) => {
        const isExpanded = Boolean(expandedIds[item.id]);
        const location = lang === 'en' ? item.locationEn : item.locationId;
        const scope = lang === 'en' ? item.scopeEn : item.scopeId;
        const responsibilities =
          lang === 'en' ? item.responsibilitiesEn : item.responsibilitiesId;
        const visibleTech = item.technologies.slice(0, 3);
        const hiddenCount = Math.max(0, item.technologies.length - 3);

        return (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
            className={`bg-white dark:bg-slate-900 hover-card-lift rounded-2xl p-5 transition-all duration-300 border shadow-sm ${
              isExpanded
                ? 'border-[#F97316] shadow-[0_12px_30px_rgba(249,115,22,0.12)]'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <button
              type="button"
              onClick={() => toggleExpand(item.id)}
              aria-expanded={isExpanded}
              className={`w-full text-left flex flex-col justify-between gap-4 focus:outline-none ${
                !isExpanded ? 'min-h-[220px]' : ''
              }`}
            >
              <div className="space-y-4 w-full">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                      isExpanded
                        ? 'bg-[#F97316]/10 border-[#F97316]/40 text-[#F97316]'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Server className="w-5 h-5" />
                  </span>

                  <ChevronDown
                    className={`w-4 h-4 text-text-secondary transition-transform duration-300 mt-1 ${
                      isExpanded ? 'rotate-180 text-text-primary' : ''
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-text-primary leading-snug">
                    {item.client}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{location}</span>
                  </p>
                  <p className="flex items-start gap-1.5 text-xs font-semibold text-text-primary/90 min-h-[32px]">
                    <Briefcase className="w-3.5 h-3.5 shrink-0 text-text-secondary mt-0.5" />
                    <span className="line-clamp-2">{scope}</span>
                  </p>
                </div>
              </div>

              {!isExpanded && (
                <div className="flex flex-wrap items-start content-start gap-1.5 min-h-[48px] w-full">
                  {visibleTech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-background/80 border border-text-secondary/20 font-mono text-[10px] font-medium text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                  {hiddenCount > 0 && (
                    <span className="px-2 py-0.5 rounded-md bg-background/80 border border-text-secondary/20 font-mono text-[10px] font-bold text-text-primary">
                      +{hiddenCount}
                    </span>
                  )}
                </div>
              )}
            </button>

            {isExpanded && (
              <div className="mt-4 pt-4 border-t border-text-secondary/15 space-y-4">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                    {t('Tanggung Jawab Utama', 'Key Responsibilities')}
                  </p>
                  <ul className="space-y-1.5">
                    {responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                    {t('Teknologi', 'Technologies')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-background/85 border border-text-secondary/20 font-mono text-[10px] font-medium text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}
