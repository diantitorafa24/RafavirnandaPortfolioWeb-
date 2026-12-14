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
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default relative border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader
          eyebrow={t('Jejak Karier', 'Career Path')}
          title={t('Pengalaman Kerja', 'Work Experience')}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative group/list flex flex-col">
        {localizedExperiences.map((item, idx) => (
          <div
            key={item.id}
            className="sticky mb-6 last:mb-0"
            style={{ top: `${6.5 + idx * 1.25}rem` }}
          >
            <motion.article
              initial={{ opacity: 0, filter: 'blur(5px)', y: 40 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="group/item glass-panel hover-card-lift relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-55 group-hover/list:blur-[1.5px] group-hover/list:scale-[0.99]"
            >
              <div className="md:col-span-1 pt-1 md:pt-2">
                <span className="text-xs font-bold tracking-widest text-text-secondary uppercase">
                  {item.period}
                </span>
              </div>

              <div className="md:col-span-3 flex flex-col">
                <h4 className="text-2xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:translate-x-1 transition-transform duration-300">
                  {item.role}
                </h4>
                <h5 className="text-sm font-bold text-text-secondary tracking-wide uppercase mb-6">
                  {item.organization} &bull; {item.location}
                </h5>

                <p className="text-base text-text-secondary font-medium leading-relaxed mb-6">
                  {item.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-bold bg-background md:bg-thirdary/80 text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/15 uppercase tracking-wider group-hover/item:bg-background group-hover/item:border-text-primary/30 transition-all duration-300"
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
    </section>
  );
}
