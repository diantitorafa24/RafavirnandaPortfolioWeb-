import { ArrowUp, Github, Instagram, Linkedin, Mail, Music2 } from 'lucide-react';
import { profileData, type SocialLink } from '@/data/profileData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
];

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
 * 3-column footer with brand summary, anchor navigation, social links, and Back to Top button.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#030712]/80 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Brand summary */}
          <div className="space-y-3">
            <p className="font-display text-lg font-bold tracking-tight text-slate-100">
              {profileData.shortName}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              {profileData.roles.join(' & ')}. Membangun antarmuka web modern dan infrastruktur
              jaringan yang terstruktur.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
              Navigasi
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social media */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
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
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/70 border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors text-xs"
                >
                  {getSocialIcon(social.platform)}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            &copy; {currentYear} {profileData.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
