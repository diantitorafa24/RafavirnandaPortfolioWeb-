import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', labelId: 'Beranda', labelEn: 'Home' },
  { id: 'about', labelId: 'Tentang', labelEn: 'About' },
  { id: 'skills', labelId: 'Keahlian', labelEn: 'Skills' },
  { id: 'experience', labelId: 'Pengalaman', labelEn: 'Experience' },
  { id: 'projects', labelId: 'Proyek', labelEn: 'Projects' },
  { id: 'certificates', labelId: 'Sertifikat', labelEn: 'Certificates' },
  { id: 'service', labelId: 'Layanan', labelEn: 'Service' },
  { id: 'contact', labelId: 'Kontak', labelEn: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  onOpenTerminal?: () => void;
}

/**
 * Fixed centered pill navigation bar with 8 portfolio sections, language switch, terminal, and theme toggle.
 */
export function Navbar({ onOpenTerminal }: NavbarProps) {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const { lang, toggleLang, t } = useLanguage();
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 w-full px-4 sm:px-6">
      <div className="max-w-5xl mx-auto glass-panel rounded-full px-5 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-sm md:text-base font-bold tracking-tight uppercase text-text-primary shrink-0"
        >
          <BrandLogo className="w-7 h-7 shrink-0 shadow-sm" />
          <span>
            PORTFOLIO<span className="text-text-secondary">.</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'text-xs xl:text-sm transition-colors duration-200 whitespace-nowrap',
                  isActive
                    ? 'text-text-primary font-bold'
                    : 'text-text-secondary hover:text-text-primary font-medium'
                )}
              >
                {t(item.labelId, item.labelEn)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label={t('Buka Console Terminal (Ctrl+K)', 'Open Console Terminal (Ctrl+K)')}
              title="Terminal (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-text-secondary/20 text-xs font-mono text-text-secondary hover:text-text-primary hover:border-text-primary/40 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden xl:inline text-[10px] opacity-75">Ctrl+K</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('Ganti bahasa ke English', 'Switch language to Indonesian')}
            className="px-2.5 py-1 rounded-full border border-text-secondary/20 text-[11px] font-mono font-bold uppercase text-text-secondary hover:text-text-primary hover:border-text-primary/40 transition-colors"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? t('Aktifkan mode terang', 'Enable light mode') : t('Aktifkan mode gelap', 'Enable dark mode')}
            className="p-2 rounded-full text-text-secondary hover:text-text-primary hover:bg-text-secondary/10 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-full text-text-primary hover:bg-text-secondary/10 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigasi mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden max-w-5xl mx-auto mt-2 glass-panel rounded-2xl p-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'px-3.5 py-2 rounded-xl text-sm transition-colors text-center',
                    isActive
                      ? 'text-text-primary font-bold bg-text-secondary/10'
                      : 'text-text-secondary hover:text-text-primary font-medium'
                  )}
                >
                  {t(item.labelId, item.labelEn)}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
