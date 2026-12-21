import { ChevronRight, FileText } from 'lucide-react';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { useLanguage } from '@/context/LanguageContext';
import { useMagnetic } from '@/hooks/useMagnetic';
import { profileData } from '@/data/profileData';

interface HeroActionsProps {
  magnet: ReturnType<typeof useMagnetic>;
  cvUrl: string | null;
}

const HERO_CHIPS = ['NOC Engineer', 'Web Developer', 'MikroTik', 'Laravel', 'n8n'];

/** Role chips + clean navy/white CTAs matching rdtyadw.net + social links. */
export function HeroActions({ magnet, cvUrl }: HeroActionsProps) {
  const { t } = useLanguage();

  return (
    <>
      <div className="flex flex-wrap gap-2 mt-4">
        {HERO_CHIPS.map((chip) => (
          <span
            key={chip}
            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3.5 mt-7">
        <a
          ref={magnet.ref}
          onPointerMove={magnet.onPointerMove}
          onPointerLeave={magnet.onPointerLeave}
          href="#projects"
          className="magnetic group cursor-pointer text-sm font-bold bg-[#0B1D39] hover:bg-[#142d54] dark:bg-white dark:hover:bg-slate-200 text-white dark:text-[#0B1D39] px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-200"
        >
          <span>{t('Lihat Portofolio', 'View Portfolio')}</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>

        <a
          href="#contact"
          className="cursor-pointer text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#0B1D39] dark:hover:border-white text-[#0B1D39] dark:text-white px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-200"
        >
          <span>{t('Hubungi Saya', 'Contact Me')}</span>
        </a>

        {cvUrl && (
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-[#0B1D39] dark:text-white px-5 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-200"
          >
            <FileText className="w-4 h-4 text-[#F97316]" />
            <span>CV</span>
          </a>
        )}
      </div>

      <div className="mt-9 pt-6 border-t border-slate-200/80 dark:border-slate-800">
        <span className="text-[11px] uppercase tracking-widest font-bold text-slate-500 dark:text-slate-400 mb-3 block">
          {t('Terhubung', 'Connect')}
        </span>
        <div className="flex flex-row flex-wrap gap-3">
          {profileData.socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (${social.handle})`}
              title={`${social.label} — ${social.handle}`}
              className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-[#F97316] hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
            >
              <SocialBrandIcon platform={social.platform} className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
