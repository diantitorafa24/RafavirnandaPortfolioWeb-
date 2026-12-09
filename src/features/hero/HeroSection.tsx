import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Github,
  Instagram,
  Mail,
  MessageCircle,
  Music2,
  ShieldCheck,
} from 'lucide-react';
import { profileData, type SocialLink } from '@/data/profileData';
import { projectsData } from '@/data/projectsData';
import { techStackData } from '@/data/techStackData';
import { RoleTypewriter } from './RoleTypewriter';

function getSocialIcon(platform: SocialLink['platform']) {
  switch (platform) {
    case 'GitHub':
      return <Github className="w-5 h-5" />;
    case 'Instagram':
      return <Instagram className="w-5 h-5" />;
    case 'TikTok':
      return <Music2 className="w-5 h-5" />;
    case 'WhatsApp':
      return <MessageCircle className="w-5 h-5" />;
    default:
      return <Mail className="w-5 h-5" />;
  }
}

const CORE_SKILLS = [
  {
    title: 'Jaringan & NOC',
    detail: 'Monitoring & troubleshooting jaringan MikroTik',
  },
  {
    title: 'Pengembangan Web',
    detail: 'Pengembangan web & manajemen database',
  },
  {
    title: 'Automasi Workflow',
    detail: 'Integrasi n8n & Telegram Bot API',
  },
];

/**
 * Hero section with Cracked Glass Futuristik typography and HUD-style
 * portrait composition featuring orbit rings, tilted </> badge, and floating skill/stat cards.
 */
export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="w-full max-w-7xl mx-auto cursor-default grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center px-6 md:px-12 pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      {/* Left column */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: -40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="flex flex-col gap-2">
          <div>
            <h1 className="text-text-primary text-4xl md:text-5xl lg:text-7xl font-normal tracking-tight leading-tight">
              Hi, I&apos;m{' '}
              <span className="font-medium bg-gradient-to-r from-[#17171a] to-[#5c5c66] dark:from-[#ededec] dark:to-[#9a9aa0] bg-clip-text text-transparent">
                {profileData.shortName}
              </span>
            </h1>
          </div>

          <RoleTypewriter roles={profileData.roles} />

          <div className="max-w-xl mt-4">
            <p className="text-text-secondary text-base md:text-lg leading-relaxed font-medium">
              {profileData.heroBio}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a
              href="#projects"
              className="group cursor-pointer text-sm md:text-base font-bold bg-[#0f172a] text-white dark:bg-[#ececec] dark:text-[#0a0a0a] px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_25px_rgba(15,23,42,0.18)] dark:shadow-[0_10px_25px_rgba(255,255,255,0.12)] transition-all duration-300 ease-out"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <a
              href="#contact"
              className="group cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.98] glass-shard transition-all duration-300 ease-out"
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-text-secondary/10">
            <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-4 block">
              Connect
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
                  className="p-3 glass-shard rounded-xl hover:border-text-primary hover:bg-text-primary hover:text-background text-text-primary hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                  {getSocialIcon(social.platform)}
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
        className="relative flex flex-col items-center justify-center mt-4 md:mt-0"
      >
        <div className="relative w-full max-w-[620px] flex items-center justify-center sm:justify-start sm:pl-4 py-8">
          {/* Portrait stage with orbit rings centered behind the enlarged portrait */}
          <div className="relative flex items-center justify-center">
            {/* Soft natural ambient aura behind portrait (never clipped) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-full blur-3xl opacity-55 dark:opacity-40 transition-opacity duration-500"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, var(--glow) 0%, transparent 68%)',
              }}
            />
            {/* Outer rotating dashed HUD ring with orbital nodes (black in light, white in dark) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[370px] sm:w-[450px] aspect-square rounded-full border border-dashed border-slate-900/35 dark:border-white/35 animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-white shadow-[0_0_10px_rgba(15,23,42,0.75)] dark:shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-900/75 dark:bg-white/80 shadow-[0_0_8px_rgba(15,23,42,0.5)] dark:shadow-[0_0_10px_rgba(255,255,255,0.7)]" />
            </div>

            {/* Middle counter-rotating futuristic arc ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[325px] sm:w-[395px] aspect-square rounded-full border-2 border-transparent border-t-slate-900/65 border-r-slate-900/20 border-b-slate-900/50 dark:border-t-white/70 dark:border-r-white/20 dark:border-b-white/50 animate-[spin_18s_linear_infinite_reverse] motion-reduce:animate-none"
            >
              <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-900/80 dark:bg-white/85" />
            </div>

            {/* Inner breathing dotted ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[280px] sm:w-[340px] aspect-square rounded-full border border-dotted border-slate-900/35 dark:border-white/35 animate-[pulse_4s_ease-in-out_infinite] motion-reduce:animate-none"
            />

            {/* Tilted </> solid high-contrast badge on upper-left */}
            <div
              aria-hidden="true"
              className="floating hidden sm:flex items-center justify-center w-14 h-14 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_12px_32px_rgba(15,23,42,0.18)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.85)] rounded-2xl -rotate-12 absolute top-10 -left-5 z-20"
            >
              <Code2 className="w-6 h-6" style={{ color: 'var(--glow)' }} />
            </div>

            {/* Center Portrait: larger borderless transparent cutout with unclipped spreading glow */}
            <div className="relative z-10 w-80 sm:w-[350px] lg:w-[400px] aspect-[3/4] flex items-end justify-center group overflow-visible">
              {!imgError ? (
                <div className="w-full h-full hero-cutout-glow group-hover:scale-105 transition-transform duration-700">
                  <img
                    src={profileData.heroAvatarUrl}
                    alt={profileData.fullName}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-contain object-bottom"
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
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
            <div className="hidden sm:block floating absolute bottom-10 -left-6 z-20 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.9)] hover-card-lift rounded-2xl px-4 py-3">
              <p
                className="font-display text-xl font-bold leading-none"
                style={{ color: 'var(--glow)' }}
              >
                {projectsData.length}+
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mt-1">
                Project Selesai
              </p>
            </div>

            {/* Floating Card 3: Bottom-right stat (solid high-contrast) */}
            <div
              className="hidden sm:block floating absolute bottom-2 -right-4 z-20 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.9)] hover-card-lift rounded-2xl px-4 py-3"
              style={{ animationDelay: '300ms' }}
            >
              <p
                className="font-display text-xl font-bold leading-none"
                style={{ color: 'var(--glow)' }}
              >
                {techStackData.length}+
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mt-1">
                Tools &amp; Skills
              </p>
            </div>
          </div>

          {/* Floating Card 1: Keahlian Utama (solid high-contrast, never overlaps face) */}
          <div className="hidden sm:block absolute top-12 right-0 z-20 w-56 lg:w-64 bg-white dark:bg-[#0e0e11] border border-slate-900/15 dark:border-white/20 shadow-[0_20px_48px_rgba(15,23,42,0.2)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.92)] hover-card-lift rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-900/10 dark:border-white/10">
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--glow)' }} />
              <p className="text-xs font-bold text-slate-900 dark:text-white tracking-wide">
                Keahlian Utama
              </p>
            </div>
            <ul className="space-y-2.5">
              {CORE_SKILLS.map((skill) => (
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
        <div className="sm:hidden w-full max-w-sm space-y-3 mt-2">
          <div className="glass-panel rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--glow)' }} />
              <p className="text-xs font-bold text-text-primary">Keahlian Utama</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {CORE_SKILLS.map((skill) => (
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
                {projectsData.length}+
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                Project Selesai
              </p>
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3 text-center">
              <p className="font-display text-lg font-bold" style={{ color: 'var(--glow)' }}>
                {techStackData.length}+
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
