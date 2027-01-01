import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Coffee, FileText, Menu, Moon, Sun, X } from 'lucide-react';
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

const SECTION_IDS: string[] = [...NAV_ITEMS.map((item) => item.id), 'support'];

interface NavbarProps {
  onOpenCv?: () => void;
}

function getTargetIslandWidth(viewportWidth: number): number {
  if (viewportWidth < 640) return Math.max(280, viewportWidth - 20);
  if (viewportWidth < 1024) return Math.min(viewportWidth - 28, 720);
  return Math.min(viewportWidth - 32, 1140);
}

/**
 * Navigation bar that starts full-width at top and smoothly morphs into a centered
 * floating Dynamic Island capsule as soon as the user scrolls past the Hero section.
 */
export function Navbar({ onOpenCv }: NavbarProps) {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const { lang, toggleLang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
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
    const updateState = () => {
      setViewportWidth(window.innerWidth);
      const heroEl = document.getElementById('home');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setIsIsland(window.scrollY > 80 && rect.bottom <= 150);
      } else {
        setIsIsland(window.scrollY > 360);
      }
    };

    updateState();
    window.addEventListener('scroll', updateState, { passive: true });
    window.addEventListener('resize', updateState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateState);
      window.removeEventListener('resize', updateState);
    };
  }, []);

  const targetIslandWidth = getTargetIslandWidth(viewportWidth);
  const morphTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      {/* Fixed-height spacer prevents any page content shift when Navbar morphs */}
      <div aria-hidden="true" className="h-[94px] w-full shrink-0" />

      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none flex flex-col items-center">
        <motion.div
          initial={false}
          animate={{
            width: isIsland ? targetIslandWidth : viewportWidth,
            marginTop: isIsland ? 14 : 0,
            borderRadius: isIsland ? 36 : 0,
          }}
          transition={morphTransition}
          className={cn(
            'pointer-events-auto overflow-hidden border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500',
            isIsland
              ? 'bg-white/85 dark:bg-[#0b1120]/85 border-slate-200/90 dark:border-slate-700/80 shadow-[0_14px_38px_-10px_rgba(11,29,57,0.22)] dark:shadow-[0_16px_42px_-10px_rgba(0,0,0,0.7)]'
              : 'bg-white/95 dark:bg-[#0b1120]/95 border-slate-200/80 dark:border-slate-700/80 border-x-0 border-t-0 shadow-none'
          )}
        >
          {/* Real-time clock telemetry bar smoothly collapses in Dynamic Island mode */}
          <motion.div
            initial={false}
            animate={{
              height: isIsland ? 0 : 29,
              opacity: isIsland ? 0 : 1,
            }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <LiveClockBar />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ height: isIsland ? 56 : 64 }}
            transition={morphTransition}
            className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 lg:gap-3"
          >
            <a href="#home" className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0">
              <BrandLogo
                className={cn(
                  'shrink-0 transition-all duration-500',
                  isIsland ? 'w-7 h-7' : 'w-8 h-8'
                )}
              />
              <div className="leading-tight min-w-0">
                <span className="block text-xs sm:text-sm font-extrabold tracking-tight text-[#0B1D39] dark:text-white whitespace-nowrap truncate">
                  rafavirnanda.my.id
                </span>
                <motion.span
                  initial={false}
                  animate={{
                    height: isIsland ? 0 : 14,
                    opacity: isIsland ? 0 : 1,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.35, ease: 'easeOut' }}
                  className="block text-[10px] font-medium text-slate-500 dark:text-slate-400 overflow-hidden whitespace-nowrap"
                >
                  NOC Engineer &amp; Web Developer
                </motion.span>
              </div>
            </a>

            {/* Desktop navigation */}
            <nav
              aria-label="Navigasi utama"
              className="hidden lg:flex items-center gap-3 xl:gap-4"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'text-xs xl:text-[13px] transition-colors duration-200 whitespace-nowrap',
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

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {onOpenCv && (
                <button
                  type="button"
                  onClick={onOpenCv}
                  aria-label={t('Lihat CV (Bahasa Indonesia)', 'View CV (English)')}
                  title={t('Lihat CV', 'View CV')}
                  className={cn(
                    'hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-xs font-bold text-[#0B1D39] dark:text-white hover:text-[#F97316] transition-all duration-300 shrink-0',
                    isIsland ? 'rounded-full' : 'rounded-lg'
                  )}
                >
                  <FileText className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>CV</span>
                </button>
              )}

              <a
                href="#support"
                aria-label={t('Dukung Karya Saya (Support Me)', 'Support Me')}
                title={t('Support Me (Saweria & QRIS)', 'Support Me (Saweria & QRIS)')}
                className={cn(
                  'hidden sm:inline-flex items-center justify-center p-2 border text-xs font-bold transition-all duration-300 shrink-0',
                  activeSection === 'support'
                    ? 'border-[#F97316] bg-[#F97316]/10 text-[#F97316]'
                    : 'border-slate-200 dark:border-slate-700 text-[#F97316] hover:border-[#F97316]',
                  isIsland ? 'rounded-full' : 'rounded-lg'
                )}
              >
                <Coffee className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={toggleLang}
                aria-label={t('Ganti bahasa ke English', 'Switch language to Indonesian')}
                className={cn(
                  'px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-bold uppercase text-slate-700 dark:text-slate-200 hover:border-[#0B1D39] dark:hover:border-white transition-all duration-300 shrink-0',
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
                  'p-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white transition-all duration-300 shrink-0',
                  isIsland ? 'rounded-full' : 'rounded-lg'
                )}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="#contact"
                className={cn(
                  'hidden md:inline-flex items-center bg-[#F97316] hover:bg-[#ea580c] text-white text-xs font-bold shadow-sm transition-all duration-300 whitespace-nowrap shrink-0',
                  isIsland ? 'px-3 py-1.5 rounded-full' : 'px-3.5 py-2 rounded-lg'
                )}
              >
                {t('Hubungi', 'Hire Me')}
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={mobileOpen}
                className={cn(
                  'lg:hidden p-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-all duration-300 shrink-0',
                  isIsland ? 'rounded-full' : 'rounded-lg'
                )}
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Mobile & Tablet drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Navigasi mobile"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className={cn(
                'pointer-events-auto lg:hidden w-full border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1120]/95 backdrop-blur-xl px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2 shadow-xl',
                isIsland
                  ? 'mt-2 max-w-[calc(100%-1.5rem)] sm:max-w-[680px] rounded-2xl'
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
              {onOpenCv && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCv();
                  }}
                  className="col-span-2 sm:col-span-4 px-3 py-2 rounded-xl text-sm text-center font-bold bg-[#0B1D39] dark:bg-white text-white dark:text-[#0B1D39] hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4 text-[#F97316]" />
                  <span>{t('Lihat CV (Versi Indonesia)', 'View CV (English Version)')}</span>
                </button>
              )}

              <a
                href="#support"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'col-span-2 sm:col-span-4 px-3 py-2 rounded-xl text-sm text-center font-bold transition-colors inline-flex items-center justify-center gap-2',
                  activeSection === 'support'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#F97316]/10 text-[#F97316] hover:bg-[#F97316]/20'
                )}
              >
                <Coffee className="w-4 h-4" />
                <span>{t('Support Me (Saweria & QRIS)', 'Support Me (Saweria & QRIS)')}</span>
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
