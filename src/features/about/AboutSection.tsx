import { useState } from 'react';
import { ArrowUpRight, Code2, FileText } from 'lucide-react';
import { profileData } from '@/data/profileData';
import { cn } from '@/utils/cn';
import { TimelineSection } from './TimelineSection';
import { StatsRow } from './StatsRow';
import { MusicSection } from './MusicSection';

/**
 * About Me section featuring a clean 2-column split matching the editorial reference,
 * interactive hover/tap portrait with concentric rings, stats, timeline, and Spotify rotation.
 */
export function AboutSection() {
  const [isAlternateView, setIsAlternateView] = useState(false);
  const [hasHoverImage, setHasHoverImage] = useState(true);
  const [hasDefaultImage, setHasDefaultImage] = useState(true);

  const nameParts = profileData.fullName.split(' ');
  const firstLine = nameParts[0] ?? profileData.shortName;
  const secondLine = nameParts.slice(1).join(' ');

  return (
    <section
      id="about"
      className="scroll-mt-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 sm:py-28 space-y-20"
    >
      {/* 2-column About split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Greeting, CTA, Bio paragraphs & Projects link */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1">
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#3B82F6]">
              Hi, I&apos;m
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              <span className="block">{firstLine}</span>
              {secondLine && <span className="block">{secondLine}</span>}
            </h2>
          </div>

          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Hubungi Saya</span>
            </a>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            {profileData.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-1">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/60 hover:bg-slate-800/80 border border-white/15 hover:border-blue-400/40 text-sm font-medium text-slate-100 transition-all"
            >
              <Code2 className="w-4 h-4 text-slate-300" />
              <span>Lihat Projek</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Right: Portrait with faint concentric rings & bottom fade */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative flex items-center justify-center w-72 sm:w-80 lg:w-96 aspect-[3/4]">
            {/* Faint concentric circular outlines behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[88%] aspect-square rounded-full border border-white/[0.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[68%] aspect-square rounded-full border border-blue-400/[0.08]"
            />

            <button
              type="button"
              onClick={() => setIsAlternateView((prev) => !prev)}
              onMouseEnter={() => setIsAlternateView(true)}
              onMouseLeave={() => setIsAlternateView(false)}
              aria-label="Foto profil interaktif"
              className="relative w-full h-full rounded-2xl overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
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
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/60 text-slate-300 rounded-2xl border border-white/10">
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

              {/* Smooth fade into cosmic background at the bottom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-transparent"
              />
            </button>
          </div>
        </div>
      </div>

      <TimelineSection />
      <StatsRow />
      <MusicSection />
    </section>
  );
}
