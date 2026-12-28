import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/utils/cn';

const RAIL_SECTIONS = [
  { id: 'home', labelId: 'Beranda', labelEn: 'Home' },
  { id: 'about', labelId: 'Tentang', labelEn: 'About' },
  { id: 'skills', labelId: 'Keahlian', labelEn: 'Skills' },
  { id: 'experience', labelId: 'Pengalaman', labelEn: 'Experience' },
  { id: 'projects', labelId: 'Proyek', labelEn: 'Projects' },
  { id: 'certificates', labelId: 'Sertifikat', labelEn: 'Certificates' },
  { id: 'service', labelId: 'Layanan', labelEn: 'Service' },
  { id: 'support', labelId: 'Dukungan', labelEn: 'Support' },
  { id: 'contact', labelId: 'Kontak', labelEn: 'Contact' },
] as const;

const SECTION_IDS = RAIL_SECTIONS.map((s) => s.id);

/**
 * Minimalist desktop side section progress rail and floating Back-to-Top button.
 */
export function ScrollSectionRail() {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label={t('Navigasi section cepat', 'Quick section navigation')}
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {RAIL_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={t(sec.labelId, sec.labelEn)}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={cn(
                  'px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 pointer-events-none',
                  isActive
                    ? 'opacity-100 translate-x-0 bg-background/90 border border-text-primary/25 text-text-primary shadow-sm'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-background/90 border border-text-secondary/20 text-text-secondary'
                )}
              >
                {t(sec.labelId, sec.labelEn)}
              </span>
              <span
                className={cn(
                  'block rounded-full transition-all duration-300',
                  isActive
                    ? 'w-2.5 h-6 bg-[#F97316] shadow-[0_0_10px_rgba(249,115,22,0.5)]'
                    : 'w-2 h-2 bg-text-secondary/40 group-hover:bg-text-primary group-hover:scale-125'
                )}
              />
            </a>
          );
        })}
      </nav>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t('Kembali ke atas', 'Back to top')}
            title={t('Kembali ke atas', 'Back to top')}
            className="fixed bottom-5 right-5 z-40 p-3 rounded-full glass-panel border border-text-primary/25 text-text-primary shadow-lg hover:scale-110 active:scale-95 transition-transform"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
