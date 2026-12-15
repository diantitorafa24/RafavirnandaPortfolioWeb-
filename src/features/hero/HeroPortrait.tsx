import { useState } from 'react';
import { Code2, ShieldCheck } from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profileData';

interface HeroPortraitProps {
  heroAvatarUrl: string;
  projectsCount: number;
  skillsCount: number;
  coreSkills: Array<{ title: string; detail: string }>;
}

/** Portrait stage: torn-paper kinetic band, jagged cutout, floating cards. */
export function HeroPortrait({ heroAvatarUrl, projectsCount, skillsCount, coreSkills }: HeroPortraitProps) {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
        <div className="relative w-full max-w-[620px] flex items-center justify-center sm:justify-start sm:pl-4 py-8">
          {/* Portrait stage with torn-paper kinetic text band & jagged sticker cutout */}
          <div className="relative flex items-center justify-center">
            {/* Torn-paper dark strip + giant kinetic moving text behind the cutout portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -right-2 sm:-left-12 sm:-right-12 lg:-right-32 top-1/2 -translate-y-1/2 -rotate-2 z-0"
            >
              {/* Top torn paper edge */}
              <svg
                viewBox="0 0 1200 32"
                preserveAspectRatio="none"
                className="w-full h-5 sm:h-6 text-[#111114] dark:text-[#070709] drop-shadow-[0_-4px_6px_rgba(0,0,0,0.25)] block -mb-px"
              >
                <path
                  fill="currentColor"
                  d="M0,32 L0,18 L34,12 L68,22 L106,9 L142,20 L185,11 L226,23 L268,8 L314,19 L355,10 L398,24 L442,12 L486,21 L530,9 L576,22 L620,10 L664,20 L710,8 L754,23 L798,11 L844,21 L888,9 L932,22 L978,12 L1022,20 L1068,10 L1114,22 L1158,13 L1200,19 L1200,32 Z"
                />
              </svg>

              {/* Kinetic scrolling typography strip */}
              <div className="bg-[#111114] dark:bg-[#070709] py-6 sm:py-8 overflow-hidden shadow-[0_18px_38px_rgba(0,0,0,0.38)]">
                <div className="animate-infinite-scroll flex items-center gap-8 whitespace-nowrap">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex items-center gap-8">
                      <span className="font-display font-black italic uppercase tracking-tight text-white/90 text-5xl sm:text-6xl lg:text-7xl leading-none">
                        RAFAVIRNANDA
                      </span>
                      <span className="text-[#ef233c] text-3xl sm:text-4xl font-black">&#9670;</span>
                      <span className="font-display font-black italic uppercase tracking-tight text-white/75 text-5xl sm:text-6xl lg:text-7xl leading-none">
                        WEB DEVELOPER
                      </span>
                      <span className="text-[#ef233c] text-3xl sm:text-4xl font-black">&#9670;</span>
                      <span className="font-display font-black italic uppercase tracking-tight text-white/90 text-5xl sm:text-6xl lg:text-7xl leading-none">
                        NOC ENGINEER
                      </span>
                      <span className="text-[#ef233c] text-3xl sm:text-4xl font-black">&#9670;</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom torn paper edge */}
              <svg
                viewBox="0 0 1200 32"
                preserveAspectRatio="none"
                className="w-full h-5 sm:h-6 text-[#111114] dark:text-[#070709] drop-shadow-[0_6px_8px_rgba(0,0,0,0.28)] block -mt-px"
              >
                <path
                  fill="currentColor"
                  d="M0,0 L1200,0 L1200,14 L1162,22 L1120,11 L1076,23 L1030,10 L986,21 L940,9 L896,22 L850,12 L804,23 L760,9 L714,20 L670,11 L624,24 L578,10 L534,21 L488,9 L444,22 L398,11 L354,23 L308,10 L264,20 L218,9 L174,22 L128,12 L84,21 L40,10 L0,18 Z"
                />
              </svg>
            </div>

            {/* Tilted </> solid high-contrast badge on upper-left */}
            <div
              aria-hidden="true"
              className="floating hidden lg:flex items-center justify-center w-14 h-14 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_12px_32px_rgba(15,23,42,0.18)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.85)] rounded-2xl -rotate-12 absolute top-10 -left-5 z-20"
            >
              <Code2 className="w-6 h-6" style={{ color: 'var(--glow)' }} />
            </div>

            {/* Center Portrait: jagged paper-cutout sticker with gentle floating */}
            <div
              className="floating relative z-10 w-80 sm:w-[350px] lg:w-[400px] aspect-[3/4] flex items-end justify-center group overflow-visible"
              style={{ animationDuration: '5s' }}
            >
              {!imgError ? (
                <div className="w-full h-full drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)] group-hover:scale-105 transition-transform duration-700">
                  <img
                    src={heroAvatarUrl}
                    alt={profileData.fullName}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-contain object-bottom"
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                    }}
                  />
                </div>
              ) : (
                <div className="w-full h-full rounded-full flex items-center justify-center bg-thirdary text-4xl font-bold text-text-primary">
                  RV
                </div>
              )}
            </div>

            {/* Floating Card 2: Bottom-left stat (solid high-contrast) */}
            <div className="hidden lg:block floating absolute bottom-10 -left-6 z-20 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.9)] hover-card-lift rounded-2xl px-4 py-3">
              <p
                className="font-display text-xl font-bold leading-none"
                style={{ color: 'var(--glow)' }}
              >
                <AnimatedCounter value={projectsCount} suffix="+" />
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mt-1">
                {t('Project Selesai', 'Completed Projects')}
              </p>
            </div>

            {/* Floating Card 3: Bottom-right stat (solid high-contrast) */}
            <div
              className="hidden lg:block floating absolute bottom-2 -right-4 z-20 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.9)] hover-card-lift rounded-2xl px-4 py-3"
              style={{ animationDelay: '300ms' }}
            >
              <p
                className="font-display text-xl font-bold leading-none"
                style={{ color: 'var(--glow)' }}
              >
                <AnimatedCounter value={skillsCount} suffix="+" />
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mt-1">
                Tools &amp; Skills
              </p>
            </div>
          </div>

          {/* Floating Card 1: Keahlian Utama (solid high-contrast, never overlaps face) */}
          <div
            className="hidden lg:block floating absolute top-12 right-0 z-20 w-56 lg:w-64 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_20px_48px_rgba(15,23,42,0.2)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.92)] hover-card-lift rounded-2xl p-4 space-y-3"
            style={{ animationDelay: '600ms' }}
          >
            <div className="flex items-center gap-2 pb-2 border-b border-slate-900/10 dark:border-white/10">
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--glow)' }} />
              <p className="text-xs font-bold text-slate-900 dark:text-white tracking-wide">
                {t('Keahlian Utama', 'Core Expertise')}
              </p>
            </div>
            <ul className="space-y-2.5">
              {coreSkills.map((skill) => (
                <li key={skill.title} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: 'var(--glow)' }}
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                      {skill.title}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug mt-0.5">
                      {skill.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
  );
}

