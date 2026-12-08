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
 * Sticky top navigation bar matching ryhar.my.id with brand logo,
 * section links, dark/light theme switcher, and mobile drawer.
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
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-text-secondary/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#home"
          className="text-xl md:text-2xl font-black tracking-tighter text-text-primary"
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
                  'px-3.5 py-2 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-thirdary text-text-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-thirdary/60'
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
            className="p-2.5 rounded-xl border border-text-secondary/20 text-text-primary hover:bg-thirdary transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 rounded-xl border border-text-secondary/20 text-text-primary hover:bg-thirdary transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-text-secondary/10 bg-background px-6 py-4 flex flex-col gap-1.5"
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
                    ? 'bg-thirdary text-text-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-thirdary/60'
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
