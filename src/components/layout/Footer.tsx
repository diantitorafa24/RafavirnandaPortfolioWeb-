import { ArrowUp } from 'lucide-react';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { profileData } from '@/data/profileData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#service', label: 'Service' },
  { href: '#contact', label: 'Contact' },
];

interface FooterProps {
  onOpenAdmin?: () => void;
}

/**
 * Minimalist 3-column footer matching ryhar.my.id with theme tokens and Back to Top.
 */
export function Footer({ onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-text-secondary/15 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <p className="text-xl font-black tracking-tighter text-text-primary">
              {profileData.brandName}
              <span className="text-text-secondary">.</span>
            </p>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              NOC Engineer &amp; Web Developer. Fokus pada stabilitas jaringan ISP, pengembangan web
              modern, dan automasi workflow.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">
              Connect
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-text-secondary/20 text-text-secondary hover:text-text-primary hover:border-text-primary transition-colors text-xs font-medium"
                >
                  <SocialBrandIcon platform={social.platform} className="w-4 h-4" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-text-secondary/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary text-center sm:text-left">
            &copy; {currentYear} {profileData.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:text-text-primary border border-text-secondary/15 hover:border-text-primary transition-colors"
              >
                Admin
              </button>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-text-primary border border-text-secondary/20 hover:border-text-primary hover:bg-thirdary transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
