import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2, FileText, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useMagnetic } from '@/hooks/useMagnetic';
import { profileData } from '@/data/profileData';
import { projectsData } from '@/data/projectsData';
import { techStackData } from '@/data/techStackData';
import { RoleTypewriter } from './RoleTypewriter';
import { NetworkCanvas } from './NetworkCanvas';

const HERO_BIO_EN =
  '12th-grade Software Engineering student (SMKN 6 Kota Bekasi) with real industry experience in the Network Operations Center (NOC) division at PT Digital Inovasi Solusi Asia (DISA). Focused on ISP network monitoring, web development, and workflow automation.';

interface HeroSectionProps {
  heroAvatarUrl?: string;
  shortName?: string;
  heroBio?: string;
  cvUrl?: string | null;
  projectsCount?: number;
  skillsCount?: number;
}

export function HeroSection({
  heroAvatarUrl = profileData.heroAvatarUrl,
  shortName = profileData.shortName,
  heroBio = profileData.heroBio,
  cvUrl = null,
  projectsCount = projectsData.length,
  skillsCount = techStackData.length,
}: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  /* Batch 3: subtle scroll parallax — portrait & floating cards drift up slower
     than the page while the text column fades slightly. Disabled on reduced-motion. */
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const portraitY = useTransform(scrollY, [0, 600], [0, -60]);
  const portraitOpacity = useTransform(scrollY, [0, 550], [1, 0.25]);
  const textY = useTransform(scrollY, [0, 600], [0, 40]);
  const parallaxStyle = prefersReducedMotion
    ? undefined
    : { y: portraitY, opacity: portraitOpacity };
  const textParallaxStyle = prefersReducedMotion ? undefined : { y: textY };

  /* Batch 4: magnetic primary CTA + staggered word-reveal headline. */
  const magnet = useMagnetic(0.2);
  const headlineWords = useMemo(
    () => t('Halo, saya', "Hi, I'm").split(' '),
    [t]
  );
  const wordReveal = useRef<HTMLSpanElement | null>(null);
  const [revealKey, setRevealKey] = useState(0);
  const revealedRef = useRef(false);

  useEffect(() => {
    const el = wordReveal.current;
    if (!el || revealedRef.current) return;
    if (prefersReducedMotion) {
      revealedRef.current = true;
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealKey((k) => k + 1);
          revealedRef.current = true;
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const displayedBio =
    lang === 'en' && heroBio === profileData.heroBio ? HERO_BIO_EN : heroBio;

  const coreSkills = [
    {
      title: t('Jaringan & NOC', 'Networking & NOC'),
      detail: t(
        'Monitoring & troubleshooting jaringan MikroTik',
        'MikroTik network monitoring & troubleshooting'
      ),
    },
    {
      title: t('Pengembangan Web', 'Web Development'),
      detail: t('Pengembangan web & manajemen database', 'Web development & database management'),
    },
    {
      title: t('Automasi Workflow', 'Workflow Automation'),
      detail: t('Integrasi n8n & Telegram Bot API', 'n8n & Telegram Bot API integration'),
    },
  ];

  return (
    <section
      id="home"
      className="relative w-full max-w-7xl mx-auto cursor-default grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center px-6 md:px-12 pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      {/* Interactive network-topology backdrop (decorative) */}
      <NetworkCanvas className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70 dark:opacity-90" />
      {/* Left column */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: -40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={textParallaxStyle}
      >
        <div className="flex flex-col gap-2">
          <div>
            <h1 className="text-text-primary text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight leading-tight">
              <span ref={wordReveal} className="inline">
                {headlineWords.map((word, i) => (
                  <motion.span
                    key={`${revealKey}-${i}`}
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.15 + i * 0.12,
                      ease: 'easeOut',
                    }}
                    className="inline-block will-change-transform"
                  >
                    {word}
                    {i < headlineWords.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                ))}
              </span>{' '}
              <span className="font-medium bg-gradient-to-r from-[#17171a] to-[#5c5c66] dark:from-[#ededec] dark:to-[#9a9aa0] bg-clip-text text-transparent">
                {shortName}
              </span>
            </h1>
          </div>

          <RoleTypewriter roles={profileData.roles} />

          <div className="max-w-xl mt-4">
            <p className="text-text-secondary text-base md:text-lg leading-relaxed font-medium">
              {displayedBio}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a
              ref={magnet.ref}
              onPointerMove={magnet.onPointerMove}
              onPointerLeave={magnet.onPointerLeave}
              href="#projects"
              className="magnetic group cursor-pointer text-sm md:text-base font-bold bg-[#0f172a] text-white dark:bg-[#ececec] dark:text-[#0a0a0a] px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_25px_rgba(15,23,42,0.18)] dark:shadow-[0_10px_25px_rgba(255,255,255,0.12)] transition-all duration-300 ease-out"
            >
              <span>{t('Jelajahi Karya', 'Explore Work')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <a
              href="#contact"
              className="group cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] glass-shard transition-all duration-300 ease-out"
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>{t('Hubungi Saya', 'Contact Me')}</span>
            </a>

            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-6 py-4 rounded-xl flex flex-row items-center justify-center gap-2.5 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] glass-shard transition-all duration-300 ease-out"
              >
                <FileText className="w-4 h-4" />
                <span>CV</span>
              </a>
            )}
          </div>

          <div className="mt-12 pt-8 border-t border-text-secondary/10">
            <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-4 block">
              {t('Terhubung', 'Connect')}
            </span>
            <div className="flex flex-row flex-wrap gap-4">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  title={`${social.label} — ${social.handle}`}
                  className="p-2.5 glass-shard rounded-xl hover:border-text-primary hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                  <SocialBrandIcon platform={social.platform} className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right column: HUD portrait with dashed orbit rings, tilted </> badge & floating cards */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: 40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={parallaxStyle}
        className="relative flex flex-col items-center justify-center mt-4 md:mt-0"
      >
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

        {/* Mobile-only clean stacked summary cards */}
        <div className="lg:hidden w-full max-w-md lg:max-w-sm space-y-3 mt-2">
          <div className="glass-panel rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--glow)' }} />
              <p className="text-xs font-bold text-text-primary">{t('Keahlian Utama', 'Core Expertise')}</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {coreSkills.map((skill) => (
                <div key={skill.title} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: 'var(--glow)' }}
                  />
                  <p className="text-xs text-text-secondary">
                    <span className="font-semibold text-text-primary">{skill.title}:</span>{' '}
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="glass-panel rounded-2xl px-4 py-3 text-center">
              <p className="font-display text-lg font-bold" style={{ color: 'var(--glow)' }}>
                <AnimatedCounter value={projectsData.length} suffix="+" />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                {t('Project Selesai', 'Completed Projects')}
              </p>
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3 text-center">
              <p className="font-display text-lg font-bold" style={{ color: 'var(--glow)' }}>
                <AnimatedCounter value={techStackData.length} suffix="+" />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                Tools &amp; Skills
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
