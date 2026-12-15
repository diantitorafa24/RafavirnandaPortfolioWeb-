import { ArrowRight, FileText, Mail } from 'lucide-react';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { useLanguage } from '@/context/LanguageContext';
import { useMagnetic } from '@/hooks/useMagnetic';
import { profileData } from '@/data/profileData';

interface HeroActionsProps {
  magnet: ReturnType<typeof useMagnetic>;
  cvUrl: string | null;
}

/** Primary/secondary CTAs (magnetic explore button, contact, CV) + social links. */
export function HeroActions({ magnet, cvUrl }: HeroActionsProps) {
  const { t } = useLanguage();

  return (
    <>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a
              ref={magnet.ref}
              onPointerMove={magnet.onPointerMove}
              onPointerLeave={magnet.onPointerLeave}
              href="#projects"
              className="magnetic group cursor-pointer text-sm md:text-base font-bold bg-[#0f172a] text-white dark:bg-[#ececec] dark:text-[#0a0a0a] px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_25px_rgba(15,23,42,0.18)] dark:shadow-[0_10px_25px_rgba(255,255,255,0.12)] transition-all duration-300 ease-out"
            >
              <span>{t('Jelajahi Karya', 'Explore Work')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <a
              href="#contact"
              className="group cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] glass-shard transition-all duration-300 ease-out"
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>{t('Hubungi Saya', 'Contact Me')}</span>
            </a>

            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-6 py-4 rounded-xl flex flex-row items-center justify-center gap-2.5 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] glass-shard transition-all duration-300 ease-out"
              >
                <FileText className="w-4 h-4" />
                <span>CV</span>
              </a>
            )}
          </div>

          <div className="mt-12 pt-8 border-t border-text-secondary/10">
            <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-4 block">
              {t('Terhubung', 'Connect')}
            </span>
            <div className="flex flex-row flex-wrap gap-4">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  title={`${social.label} — ${social.handle}`}
                  className="p-2.5 glass-shard rounded-xl hover:border-text-primary hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                  <SocialBrandIcon platform={social.platform} className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
    </>
  );
}

