import { lazy, Suspense } from 'react';
import { ArrowRight, Github, Instagram, Linkedin, Mail, Music2 } from 'lucide-react';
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
 * Full-viewport Hero section with fluid container sizing across all zoom levels,
 * editorial copy, role typewriter, CTAs, and a top-anchored 3D Lanyard ID Card.
 */
export function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-24 relative min-h-[100dvh] w-full flex items-center overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left: Copy, CTAs & Find Me */}
        <div className="lg:col-span-6 pt-28 lg:pt-10 pb-4 lg:pb-10 space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs font-mono text-blue-300">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>{profileData.fullName}</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-bold leading-[1.08] tracking-tight bg-gradient-to-r from-blue-400 via-blue-200 to-white bg-clip-text text-transparent">
              {profileData.shortName}
            </h1>
            <RoleTypewriter roles={profileData.roles} />
          </div>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
            {profileData.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium shadow-[0_0_24px_rgba(59,130,246,0.35)] border border-blue-400/20 transition-all"
            >
              <span>Lihat Projek</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-slate-100 text-sm font-medium border border-white/10 hover:border-blue-400/40 transition-all"
            >
              <span>Hubungi Saya</span>
            </a>
          </div>

          <div className="pt-4 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Find Me
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors text-xs font-medium"
                >
                  {getSocialIcon(social.platform)}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Full-height 3D Lanyard ID Card hanging from top edge */}
        <div className="lg:col-span-6 pb-10 lg:pb-0">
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
