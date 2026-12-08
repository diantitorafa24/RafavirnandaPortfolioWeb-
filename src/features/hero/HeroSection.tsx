import { lazy, Suspense } from 'react';
import { ArrowRight, Github, Instagram, Linkedin, Mail, Music2, Send } from 'lucide-react';
import { profileData, type SocialLink } from '@/data/profileData';
import { RoleTypewriter } from './RoleTypewriter';

const LanyardCanvas = lazy(() =>
  import('@/components/three/LanyardCanvas').then((mod) => ({
    default: mod.LanyardCanvas,
  }))
);

function getSocialIcon(platform: SocialLink['platform']) {
  switch (platform) {
    case 'GitHub':
      return <Github className="w-4 h-4" />;
    case 'Instagram':
      return <Instagram className="w-4 h-4" />;
    case 'TikTok':
      return <Music2 className="w-4 h-4" />;
    case 'LinkedIn':
      return <Linkedin className="w-4 h-4" />;
    case 'Email':
      return <Mail className="w-4 h-4" />;
  }
}

/**
 * Full-viewport Hero section matching the Dark Cosmic Editorial Tech aesthetic
 * with two-line gradient/white headline, typewriter role, pill CTAs,
 * square Find Me icons, and a top-anchored 3D Lanyard ID Card.
 */
export function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-24 relative min-h-[100dvh] w-full flex items-center overflow-hidden"
    >
      {/* Subtle radial blue ambient glow behind left Hero copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-24 w-[480px] h-[480px] rounded-full bg-[#1D4ED8]/20 blur-[140px]"
      />

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left: Copy, CTAs & Find Me */}
        <div className="lg:col-span-6 pt-28 lg:pt-12 pb-4 lg:pb-12 space-y-6 z-10">
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.08] tracking-tight">
              <span className="block bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#818CF8] bg-clip-text text-transparent">
                Welcome to
              </span>
              <span className="block text-white mt-0.5">My Portfolio</span>
            </h1>
            <RoleTypewriter roles={profileData.roles} />
          </div>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg">
            {profileData.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all"
            >
              <span>Lihat Projek</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900/55 hover:bg-slate-800/80 text-slate-100 text-sm font-medium border border-white/15 hover:border-blue-400/40 transition-all"
            >
              <span>Hubungi Saya</span>
              <Send className="w-3.5 h-3.5 text-slate-300" />
            </a>
          </div>

          <div className="pt-3 flex items-center gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Find Me
            </p>
            <div className="flex items-center gap-2.5">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  title={`${social.label} (${social.handle})`}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/45 hover:bg-slate-800/80 transition-all"
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Full-height 3D Lanyard ID Card hanging from top edge */}
        <div className="lg:col-span-6 pb-8 lg:pb-0">
          <Suspense
            fallback={
              <div className="w-full h-[440px] sm:h-[520px] lg:h-[100dvh] flex items-center justify-center">
                <div className="w-56 aspect-[2/3] rounded-2xl border border-white/10 bg-slate-900/40 flex items-center justify-center text-xs font-mono text-slate-500">
                  Memuat 3D Lanyard...
                </div>
              </div>
            }
          >
            <LanyardCanvas />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
