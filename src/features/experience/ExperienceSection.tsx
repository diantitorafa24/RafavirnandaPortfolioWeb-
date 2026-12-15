import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { localizeExperience } from '@/data/enTranslations';
import { profileData, type ExperienceItem } from '@/data/profileData';

interface ExperienceSectionProps {
  experiences?: ExperienceItem[];
}

/**
 * Work Experience section with sticky stacking cards (Batch 3 effect):
 * each card pins below the navbar and the next card slides over it as the
 * user scrolls. Hover blur-dim of sibling cards is preserved.
 */
export function ExperienceSection({
  experiences = profileData.experience,
}: ExperienceSectionProps) {
  const { lang, t } = useLanguage();
  const localizedExperiences = experiences.map((item) => localizeExperience(item, lang));

  return (
    <section
      id="experience"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 cursor-default relative"
    >
      <div className="px-6 md:px-12">
        <SectionHeader
          eyebrow={t('Jejak Karier', 'Career Path')}
          title={t('Pengalaman Kerja', 'Work Experience')}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute left-9 sm:left-[3.25rem] md:left-[3.5rem] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#6BE0F2]/80 via-text-primary/30 to-transparent"
        />

        <div className="group/list flex flex-col gap-6">
          {localizedExperiences.map((item, idx) => (
            <div key={item.id} className="relative pl-8 sm:pl-12">
              {/* Timeline milestone node */}
              <span
                aria-hidden="true"
                className={`absolute left-[5px] sm:left-0 top-7 w-3.5 h-3.5 rounded-full border-2 border-background transition-transform duration-300 ${
                  idx === 0
                    ? 'bg-[#6BE0F2] shadow-[0_0_12px_#6BE0F2] scale-110'
                    : 'bg-text-primary/70'
                }`}
              />

              <motion.article
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: 'easeOut' }}
                className={`group/item glass-panel hover-card-lift relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-6 md:p-7 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-60 ${
                  idx === 0 ? 'gradient-border-featured' : ''
                }`}
              >
                <div className="md:col-span-3 pt-0.5 flex flex-col items-start gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-background/85 border border-text-primary/20 font-mono text-[11px] font-bold tracking-wider text-text-primary uppercase">
                    {item.period}
                  </span>
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0ea5e9] dark:text-[#6BE0F2]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6BE0F2] animate-pulse" />
                      {t('Aktif Saat Ini', 'Current Role')}
                    </span>
                  )}
                </div>

                <div className="md:col-span-9 flex flex-col">
                  <h4 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:translate-x-1 transition-transform duration-300">
                    {item.role}
                  </h4>
                  <h5 className="text-xs sm:text-sm font-bold text-text-secondary tracking-wide uppercase mb-4">
                    {item.organization} &bull; {item.location}
                  </h5>

                  <p className="text-sm sm:text-base text-text-secondary font-medium leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-bold bg-background/85 text-text-primary px-3 py-1 rounded-lg border border-text-secondary/20 uppercase tracking-wider group-hover/item:border-text-primary/35 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
