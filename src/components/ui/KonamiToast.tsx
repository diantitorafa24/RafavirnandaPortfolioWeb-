import { PartyPopper } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Toast notification shown while the Konami "party mode" is active.
 */
export function KonamiToast({ active }: { active: boolean }) {
  const { t } = useLanguage();
  return (
    <div
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] transition-all duration-500 ${
        active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="glass-panel rounded-2xl px-5 py-3 flex items-center gap-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
        <PartyPopper className="w-5 h-5" style={{ color: 'var(--glow)' }} />
        <p className="text-sm font-bold text-text-primary">
          {t(
            'Kode Konami aktif! Selamat, kamu menemukan easter egg 🎉',
            'Konami code unlocked! You found the easter egg 🎉'
          )}
        </p>
      </div>
    </div>
  );
}
