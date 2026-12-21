import { useLanguage } from '@/context/LanguageContext';

interface HeroHeadlineProps {
  shortName: string;
}

/** Clean pill eyebrow + bold navy headline matching rdtyadw.net. */
export function HeroHeadline({ shortName }: HeroHeadlineProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200">
        <span className="w-2 h-2 rounded-full bg-[#F97316]" />
        <span>{t('Halo, saya', "Hi, I'm")}</span>
      </span>

      <h1 className="text-[#0B1D39] dark:text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
        {shortName}
      </h1>
    </div>
  );
}
