import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'service', label: 'Service' },
  { id: 'contact', label: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/**
 * Fixed centered pill navigation bar with 8 portfolio sections and theme toggle.
 */
export function Navbar() {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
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
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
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
                  {item.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
