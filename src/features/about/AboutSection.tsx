import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';
import { cn } from '@/utils/cn';
import { TimelineSection } from './TimelineSection';
import { StatsRow } from './StatsRow';
import { MusicSection } from './MusicSection';

/**
 * About Me section featuring a 3-column desktop layout, interactive hover/tap portrait,
 * education & experience timeline, automated stats, and Spotify daily rotation.
 */
export function AboutSection() {
  const [isAlternateView, setIsAlternateView] = useState(false);
  const [hasHoverImage, setHasHoverImage] = useState(true);
  const [hasDefaultImage, setHasDefaultImage] = useState(true);

  return (
    <section id="about" className="scroll-mt-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 sm:py-24 space-y-16">
      <SectionHeader
        eyebrow="About Me"
        title="Mengenal Lebih Dekat"
        description="Perpaduan antara pengembangan antarmuka web modern dan pemahaman infrastruktur jaringan."
      />

      {/* 3-column profile layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Greeting & primary CTA */}
        <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/70 border border-white/10 text-xs font-mono text-slate-300">
            <span>{profileData.roles.join(' / ')}</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-100 leading-snug">
            {profileData.aboutGreeting}
          </h3>
          <p className="text-sm text-slate-400">
            Berfokus pada kode yang terstruktur, performa cepat, dan konektivitas yang stabil.
          </p>
          <div className="pt-1 flex justify-center lg:justify-start">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800/90 border border-white/10 hover:border-blue-400/40 text-sm font-medium text-slate-100 transition-colors"
            >
              <span>Jelajahi Karya</span>
              <ArrowRight className="w-4 h-4 text-blue-400" />
            </a>
          </div>
        </div>

        {/* Center: Interactive portrait with hover/tap transition */}
        <div className="lg:col-span-4 flex justify-center">
          <button
            type="button"
            onClick={() => setIsAlternateView((prev) => !prev)}
            onMouseEnter={() => setIsAlternateView(true)}
            onMouseLeave={() => setIsAlternateView(false)}
            aria-label="Foto profil interaktif"
            className="group relative w-64 sm:w-72 aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-[#0B1120] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          >
            {hasDefaultImage ? (
              <img
                src={profileData.aboutImages.defaultUrl}
                alt={profileData.fullName}
                onError={() => setHasDefaultImage(false)}
                className={cn(
                  'w-full h-full object-cover transition-all duration-500',
                  isAlternateView && !hasHoverImage ? 'scale-105 contrast-110' : 'scale-100',
                  isAlternateView && hasHoverImage ? 'opacity-0 scale-105' : 'opacity-100'
                )}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-slate-300">
                <span className="font-display text-5xl font-bold">RV</span>
                <span className="font-mono text-xs text-slate-500 mt-2">
                  {profileData.shortName}
                </span>
              </div>
            )}

            {hasHoverImage && (
              <img
                src={profileData.aboutImages.hoverUrl}
                alt={`${profileData.fullName} alternatif`}
                onError={() => setHasHoverImage(false)}
                className={cn(
                  'absolute inset-0 w-full h-full object-cover transition-all duration-500',
                  isAlternateView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                )}
              />
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-center justify-between">
              <span className="font-mono text-[11px] text-slate-200">{profileData.shortName}</span>
              <span className="font-mono text-[10px] text-blue-300/90">
                {hasHoverImage ? 'Hover / Tap' : 'Portrait'}
              </span>
            </div>
          </button>
        </div>

        {/* Right: 2 bio paragraphs & Contact CTA */}
        <div className="lg:col-span-4 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          {profileData.aboutParagraphs.map((paragraph, index) => (
            <p key={index} className="text-slate-400">
              {paragraph}
            </p>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>Diskusi atau kolaborasi</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <StatsRow />
      <TimelineSection />
      <MusicSection />
    </section>
  );
}
