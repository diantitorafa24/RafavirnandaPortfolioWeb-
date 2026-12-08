import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profileData } from '@/data/profileData';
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
 * Floating monochrome frosted-glass navigation bar with active pill indicator,
 * dark/light mode switcher, and responsive mobile drawer.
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
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="text-xl md:text-2xl font-black tracking-tighter text-text-primary shrink-0"
        >
          {profileData.brandName}
          <span className="text-text-secondary">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap',
                  isActive
                    ? 'bg-[#0f172a] text-white dark:bg-[#ececec] dark:text-[#0a0a0a] font-semibold shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-text-secondary/10'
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
            className="p-2.5 rounded-xl glass-shard text-text-primary hover:scale-105 transition-transform"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 rounded-xl glass-shard text-text-primary"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="md:hidden max-w-7xl mx-auto mt-2 glass-panel rounded-2xl p-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-text-primary text-background font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-text-secondary/10'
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
