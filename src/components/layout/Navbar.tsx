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
 * Navigation bar that starts full-width at top and morphs into a floating
 * Dynamic Island capsule once the user scrolls past the Hero section.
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
  const [isIsland, setIsIsland] = useState(false);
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

  useEffect(() => {
    const checkScroll = () => {
      const heroEl = document.getElementById('home');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setIsIsland(window.scrollY > 80 && rect.bottom <= 140);
      } else {
        setIsIsland(window.scrollY > 360);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  return (
    <>
      {/* Fixed-height spacer prevents any page content shift when Navbar morphs */}
      <div aria-hidden="true" className="h-[94px] w-full shrink-0" />

      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none flex flex-col items-center">
        <div
          className={cn(
            'pointer-events-auto w-full border backdrop-blur-xl motion-reduce:transition-none',
            isIsland
              ? 'mt-3 max-w-[calc(100%-1.5rem)] sm:max-w-[640px] lg:max-w-[1020px] rounded-full bg-white/80 dark:bg-[#0b1120]/80 border-slate-200/90 dark:border-slate-700/80 shadow-[0_14px_38px_-10px_rgba(11,29,57,0.22)] dark:shadow-[0_16px_42px_-10px_rgba(0,0,0,0.65)]'
              : 'mt-0 max-w-full rounded-none bg-white/90 dark:bg-[#0b1120]/90 border-x-0 border-t-0 border-b-slate-200/80 dark:border-b-slate-800/80 shadow-none'
          )}
          style={{
            transition:
              'max-width 520ms cubic-bezier(0.34, 1.35, 0.64, 1), margin-top 520ms cubic-bezier(0.34, 1.35, 0.64, 1), border-radius 520ms cubic-bezier(0.34, 1.35, 0.64, 1), background-color 450ms ease, border-color 450ms ease, box-shadow 500ms ease',
          }}
        >
          {/* Real-time clock telemetry bar smoothly collapses in Dynamic Island mode */}
          <div
            className={cn(
              'overflow-hidden transition-all duration-500 ease-out motion-reduce:transition-none',
              isIsland ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-12 opacity-100'
            )}
          >
            <LiveClockBar />
          </div>

          <div
            className={cn(
              'mx-auto flex items-center justify-between transition-all duration-500 ease-out motion-reduce:transition-none',
              isIsland
                ? 'h-14 px-4 sm:px-5 gap-3'
                : 'max-w-7xl h-16 px-4 sm:px-6 lg:px-10 gap-4'
            )}
          >
            <a href="#home" className="inline-flex items-center gap-2.5 shrink-0">
              <BrandLogo
                className={cn(
                  'shrink-0 transition-all duration-500',
                  isIsland ? 'w-7 h-7' : 'w-8 h-8'
                )}
              />
              <div className="leading-tight">
                <span className="block text-sm font-extrabold tracking-tight text-[#0B1D39] dark:text-white">
                  rafavirnanda.my.id
                </span>
                <span
                  className={cn(
                    'block text-[10px] font-medium text-slate-500 dark:text-slate-400 overflow-hidden transition-all duration-400',
                    isIsland ? 'max-h-0 opacity-0' : 'max-h-4 opacity-100'
                  )}
                >
                  NOC Engineer &amp; Web Developer
                </span>
              </div>
            </a>

            {/* Desktop navigation */}
            <nav
              aria-label="Navigasi utama"
              className={cn(
                'hidden lg:flex items-center transition-all duration-500',
                isIsland ? 'gap-3.5 xl:gap-4' : 'gap-5'
              )}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'transition-colors duration-200 whitespace-nowrap',
                      isIsland ? 'text-xs' : 'text-xs xl:text-sm',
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

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  aria-label={t('Buka Console Terminal (Ctrl+K)', 'Open Console Terminal (Ctrl+K)')}
                  title="Terminal (Ctrl+K)"
                  className={cn(
                    'hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-[#0B1D39] dark:hover:border-white transition-all duration-300',
                    isIsland ? 'rounded-full' : 'rounded-lg'
                  )}
                >
                  <Terminal className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={toggleLang}
                aria-label={t('Ganti bahasa ke English', 'Switch language to Indonesian')}
                className={cn(
                  'px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-bold uppercase text-slate-700 dark:text-slate-200 hover:border-[#0B1D39] dark:hover:border-white transition-all duration-300',
                  isIsland ? 'rounded-full' : 'rounded-lg'
                )}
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
                className={cn(
                  'p-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white transition-all duration-300',
                  isIsland ? 'rounded-full' : 'rounded-lg'
                )}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="#contact"
                className={cn(
                  'hidden md:inline-flex items-center bg-[#F97316] hover:bg-[#ea580c] text-white text-xs font-bold shadow-sm transition-all duration-300',
                  isIsland ? 'px-3.5 py-1.5 rounded-full' : 'px-4 py-2 rounded-lg'
                )}
              >
                {t('Hubungi Saya', 'Hire Me')}
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={mobileOpen}
                className={cn(
                  'lg:hidden p-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-all duration-300',
                  isIsland ? 'rounded-full' : 'rounded-lg'
                )}
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Navigasi mobile"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(
                'pointer-events-auto lg:hidden w-full border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1120]/95 backdrop-blur-xl px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2 shadow-xl',
                isIsland
                  ? 'mt-2 max-w-[calc(100%-1.5rem)] sm:max-w-[640px] rounded-2xl'
                  : 'border-x-0 rounded-none'
              )}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'px-3 py-2 rounded-xl text-sm text-center transition-colors',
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
    </>
  );
}
