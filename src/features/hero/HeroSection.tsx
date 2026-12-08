import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Github,
  GraduationCap,
  Instagram,
  Mail,
  MessageCircle,
  Music2,
  Server,
} from 'lucide-react';
import { profileData, type SocialLink } from '@/data/profileData';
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

const BADGE_ICONS = [
  <Server key="server" className="w-4 h-4" />,
  <GraduationCap key="grad" className="w-4 h-4" />,
  <Cpu key="cpu" className="w-4 h-4" />,
];

/**
 * Hero section matching ryhar.my.id: blur-slide entrance, monochrome typography,
 * typewriter role, CTA buttons, Connect icons, circular grayscale-to-color portrait,
 * and floating credential badges.
 */
export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="w-full max-w-7xl mx-auto cursor-default grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center px-6 md:px-12 py-24 md:py-32 overflow-hidden"
    >
      {/* Left column */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: -40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="flex flex-col gap-2">
          <div>
            <h1 className="text-text-primary text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-tight">
              Hi, I&apos;m
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary">
                {' '}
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
              className="cursor-pointer text-sm md:text-base font-bold bg-text-primary text-background px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.1)] transition-all duration-300 ease-out"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contacts"
              className="cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] hover:bg-thirdary/40 transition-all duration-300 ease-out bg-background/50 backdrop-blur-sm shadow-[0_4px_10px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_10px_rgba(255,255,255,0.02)]"
            >
              <Mail className="w-4 h-4" />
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
                  className="p-3 border border-text-secondary/20 rounded-xl hover:border-text-primary hover:bg-text-primary hover:text-background text-text-primary transition-all duration-300"
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right column: Circular portrait + floating badges */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: 40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="flex flex-col items-center justify-center relative mt-12 md:mt-0">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-thirdary to-background rounded-full scale-110 opacity-50 blur-2xl"
          />

          <div className="relative z-10 p-2 bg-background border border-text-secondary/10 rounded-full shadow-2xl group w-64 sm:w-80 lg:w-[400px] aspect-square">
            {!imgError ? (
              <img
                src={profileData.avatarUrl}
                alt={profileData.fullName}
                onError={() => setImgError(true)}
                className="w-full h-full rounded-full object-cover aspect-square floating grayscale hover:grayscale-0 group-hover:grayscale-0 transition-all duration-700 cursor-pointer"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-thirdary flex items-center justify-center text-5xl font-black text-text-primary">
                RV
              </div>
            )}
          </div>

          <div className="mt-6 md:mt-0 md:absolute md:-bottom-10 md:-left-4 lg:-left-12 z-20 flex flex-col gap-3">
            {profileData.heroBadges.map((badge, index) => (
              <div
                key={badge}
                className="floating flex items-center gap-3 bg-background/90 backdrop-blur-md border border-text-secondary/10 p-3 pr-5 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-text-primary text-background p-2 rounded-xl shrink-0">
                  {BADGE_ICONS[index] ?? <Cpu className="w-4 h-4" />}
                </div>
                <span className="text-xs md:text-sm font-semibold text-text-primary whitespace-nowrap">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
