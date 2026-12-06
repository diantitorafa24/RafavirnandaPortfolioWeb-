import { Volume2, VolumeX } from 'lucide-react';
import { profileData } from '@/data/profileData';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useAmbientAudio } from '@/hooks/useAmbientAudio';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/**
 * Floating translucent pill navbar with active section highlight and ambient audio toggle.
 */
export function FloatingNavbar() {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const { isPlaying, isAvailable, toggleAudio } = useAmbientAudio(profileData.ambientAudioUrl);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 max-w-[calc(100vw-24px)]">
      <nav
        aria-label="Navigasi utama"
        className="flex items-center gap-1 sm:gap-1.5 px-2 py-1.5 rounded-full bg-slate-900/55 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap',
                isActive
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30 shadow-[0_0_16px_rgba(59,130,246,0.2)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              )}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={toggleAudio}
        disabled={!isAvailable}
        aria-label={isPlaying ? 'Matikan musik latar' : 'Putar musik latar'}
        title={
          !isAvailable
            ? 'Audio latar belum tersedia'
            : isPlaying
              ? 'Matikan musik latar'
              : 'Putar musik latar'
        }
        className={cn(
          'flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/55 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-200 shrink-0',
          isPlaying
            ? 'text-blue-400 border-blue-400/35'
            : 'text-slate-300 hover:text-white hover:border-white/20',
          !isAvailable && 'opacity-50 cursor-not-allowed'
        )}
      >
        {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>
    </header>
  );
}
