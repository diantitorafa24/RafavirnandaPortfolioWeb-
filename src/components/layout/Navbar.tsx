import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'techstack', label: 'Tech Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contacts', label: 'Contacts' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/**
 * Centered floating pill navigation bar matching ryhar.my.id ("PORTFOLIO." + links + theme toggle).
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
      <div className="max-w-4xl mx-auto glass-panel rounded-full px-6 h-14 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="text-sm md:text-base font-black tracking-tight uppercase text-text-primary shrink-0"
        >
          PORTFOLIO<span className="text-text-secondary">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'text-xs sm:text-sm transition-colors duration-200 whitespace-nowrap',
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
            className="md:hidden p-2 rounded-full text-text-primary hover:bg-text-secondary/10 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="md:hidden max-w-4xl mx-auto mt-2 glass-panel rounded-2xl p-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-4 py-2.5 rounded-xl text-sm transition-colors',
                  isActive
                    ? 'text-text-primary font-bold bg-text-secondary/10'
                    : 'text-text-secondary hover:text-text-primary font-medium'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
