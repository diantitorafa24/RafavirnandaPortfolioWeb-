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
 * Unified floating translucent pill navbar with active indicator,
 * vertical hairline divider, and integrated ambient audio toggle.
 */
export function FloatingNavbar() {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const { isPlaying, isAvailable, toggleAudio } = useAmbientAudio(profileData.ambientAudioUrl);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-24px)]">
      <nav
        aria-label="Navigasi utama"
        className="flex items-center gap-1 sm:gap-1.5 px-2 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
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
                  ? 'bg-white/[0.08] text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              )}
            >
              {item.label}
            </a>
          );
        })}

        <span aria-hidden="true" className="h-5 w-px bg-white/15 mx-1 shrink-0" />

        <button
          type="button"
          onClick={toggleAudio}
          disabled={!isAvailable}
          aria-label={isPlaying ? 'Matikan suara' : 'Putar suara'}
          title={
            !isAvailable ? 'Audio latar belum tersedia' : isPlaying ? 'Matikan suara' : 'Putar suara'
          }
          className={cn(
            'flex items-center justify-center w-8 h-8 rounded-full transition-colors shrink-0',
            isPlaying
              ? 'text-blue-400 bg-blue-500/15'
              : 'text-slate-300 hover:text-white hover:bg-white/10',
            !isAvailable && 'opacity-45 cursor-not-allowed'
          )}
        >
          {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </nav>
    </header>
  );
}
