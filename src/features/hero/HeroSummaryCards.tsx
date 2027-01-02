import { ShieldCheck } from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useLanguage } from '@/context/LanguageContext';
import { projectsData } from '@/data/projectsData';
import { techStackData } from '@/data/techStackData';

interface HeroSummaryCardsProps {
  coreSkills: Array<{ title: string; detail: string }>;
}

/** Mobile-only stacked summary cards (skills + stats). */
export function HeroSummaryCards({ coreSkills }: HeroSummaryCardsProps) {
  const { t } = useLanguage();

  return (
        <div className="lg:hidden w-full max-w-md lg:max-w-sm space-y-3 mt-2">
          <div className="bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-slate-800 shadow-sm rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--glow)' }} />
              <p className="text-xs font-bold text-text-primary">{t('Keahlian Utama', 'Core Expertise')}</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {coreSkills.map((skill) => (
                <div key={skill.title} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: 'var(--glow)' }}
                  />
                  <p className="text-xs text-text-secondary">
                    <span className="font-semibold text-text-primary">{skill.title}:</span>{' '}
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-slate-800 shadow-sm rounded-2xl px-4 py-3 text-center">
              <p className="font-display text-lg font-bold" style={{ color: 'var(--glow)' }}>
                <AnimatedCounter value={projectsData.length} suffix="+" />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                {t('Project Selesai', 'Completed Projects')}
              </p>
            </div>
            <div className="bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-slate-800 shadow-sm rounded-2xl px-4 py-3 text-center">
              <p className="font-display text-lg font-bold" style={{ color: 'var(--glow)' }}>
                <AnimatedCounter value={techStackData.length} suffix="+" />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                Tools &amp; Skills
              </p>
            </div>
          </div>
        </div>
  );
}

