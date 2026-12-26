import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { LiveClockBar } from '@/components/ui/LiveClockWidget';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', labelId: 'Beranda', labelEn: 'Home' },
  { id: 'about', labelId: 'Tentang Saya', labelEn: 'About' },
  { id: 'skills', labelId: 'Keahlian', labelEn: 'Skills' },
  { id: 'experience', labelId: 'Pengalaman', labelEn: 'Experience' },
  { id: 'projects', labelId: 'Portofolio', labelEn: 'Portfolio' },
  { id: 'certificates', labelId: 'Sertifikasi', labelEn: 'Certificates' },
  { id: 'service', labelId: 'Layanan', labelEn: 'Services' },
  { id: 'contact', labelId: 'Kontak', labelEn: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  onOpenTerminal?: () => void;
}

/**
 * Sticky full-width clean navigation bar matching rdtyadw.net's layout and typography.
 */
export function Navbar({ onOpenTerminal }: NavbarProps) {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const { lang, toggleLang, t } = useLanguage();
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 w-full bg-white/90 dark:bg-[#0b1120]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
      <LiveClockBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="inline-flex items-center gap-2.5 shrink-0">
          <BrandLogo className="w-8 h-8 shrink-0" />
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-[#0B1D39] dark:text-white">
              rafavirnanda.my.id
            </span>
            <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
              NOC Engineer &amp; Web Developer
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-5">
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
                    ? 'text-[#F97316] font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white font-medium'
                )}
              >
                {t(item.labelId, item.labelEn)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label={t('Buka Console Terminal (Ctrl+K)', 'Open Console Terminal (Ctrl+K)')}
              title="Terminal (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-[#0B1D39] dark:hover:border-white transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('Ganti bahasa ke English', 'Switch language to Indonesian')}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-bold uppercase text-slate-700 dark:text-slate-200 hover:border-[#0B1D39] dark:hover:border-white transition-colors"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={
              isDark
                ? t('Aktifkan mode terang', 'Enable light mode')
                : t('Aktifkan mode gelap', 'Enable dark mode')
            }
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-[#F97316] hover:bg-[#ea580c] text-white text-xs font-bold shadow-sm transition-colors"
          >
            {t('Hubungi Saya', 'Hire Me')}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm text-center transition-colors',
                    isActive
                      ? 'bg-[#F97316]/10 text-[#F97316] font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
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
