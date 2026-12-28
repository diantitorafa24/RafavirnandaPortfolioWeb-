import { useState } from 'react';
import { ArrowUp, QrCode } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { DigitalCardModal } from '@/components/ui/DigitalCardModal';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { profileData } from '@/data/profileData';
import { NocStatusPill } from './NocStatusPill';

const NAV_LINKS = [
  { href: '#home', labelId: 'Beranda', labelEn: 'Home' },
  { href: '#about', labelId: 'Tentang Saya', labelEn: 'About' },
  { href: '#skills', labelId: 'Keahlian', labelEn: 'Skills' },
  { href: '#experience', labelId: 'Pengalaman', labelEn: 'Experience' },
  { href: '#projects', labelId: 'Portofolio', labelEn: 'Portfolio' },
  { href: '#certificates', labelId: 'Sertifikasi', labelEn: 'Certificates' },
  { href: '#service', labelId: 'Layanan', labelEn: 'Services' },
  { href: '#support', labelId: 'Support Me', labelEn: 'Support Me' },
  { href: '#contact', labelId: 'Kontak', labelEn: 'Contact' },
];

/**
 * Minimalist 3-column footer matching ryhar.my.id with theme tokens and Back to Top.
 */
export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [qrOpen, setQrOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1120]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8 shrink-0 shadow-sm" />
              <p className="text-xl font-black tracking-tighter text-text-primary">
                {profileData.brandName}
                <span className="text-text-secondary">.</span>
              </p>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              {t(
                'NOC Engineer & Web Developer. Fokus pada stabilitas jaringan ISP, pengembangan web modern, dan automasi workflow.',
                'NOC Engineer & Web Developer. Focused on ISP network reliability, modern web development, and workflow automation.'
              )}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">
              {t('Navigasi', 'Navigation')}
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {t(link.labelId, link.labelEn)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">
              {t('Terhubung', 'Connect')}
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

        <div className="mt-10 pt-6 border-t border-text-secondary/10 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <p className="text-xs text-text-secondary text-center sm:text-left">
              &copy; {currentYear} {profileData.fullName}. All rights reserved.
            </p>
            <NocStatusPill />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-text-primary border border-text-secondary/20 hover:border-[#F97316] hover:text-[#F97316] transition-colors"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>{t('Kartu QR', 'QR Card')}</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-text-primary border border-text-secondary/20 hover:border-text-primary hover:bg-thirdary transition-colors"
            >
              <span>{t('Kembali ke Atas', 'Back to Top')}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <DigitalCardModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </footer>
  );
}
