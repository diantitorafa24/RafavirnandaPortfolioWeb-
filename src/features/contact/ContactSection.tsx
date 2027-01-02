import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, QrCode, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DigitalCardModal } from '@/components/ui/DigitalCardModal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { profileData } from '@/data/profileData';
import { ContactForm } from './ContactForm';
import { CommentSection } from './CommentSection';
import { LocalTimeBadge } from './LocalTimeBadge';

/**
 * Contact Me section: clean white/navy/orange layout featuring an interactive Bekasi map,
 * 2x2 social connect grid + direct email card, Contact Form, and Real-Time Visitor Comments.
 */
export function ContactSection() {
  const { t } = useLanguage();
  const [toast, setToast] = useState<ToastState | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profileData.personalDetails.email);
      setCopiedEmail(true);
      setToast({
        type: 'success',
        message: t('Alamat email berhasil disalin!', 'Email address copied!'),
      });
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setToast({
        type: 'error',
        message: profileData.personalDetails.email,
      });
    }
  }, [t]);

  const handleNotify = useCallback((nextToast: ToastState) => {
    setToast(nextToast);
  }, []);

  const handleDismiss = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <section
      id="contact"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 cursor-default relative overflow-hidden"
    >
      <div className="px-6 md:px-12">
        <SectionHeader
          eyebrow={t('Terhubung', 'Get In Touch')}
          title={t('Hubungi Saya', 'Contact Me')}
          subtitle={t(
            'Terbuka untuk kolaborasi proyek, diskusi teknis, maupun peluang karier baru.',
            'Open to project collaborations, technical discussions, and new career opportunities.'
          )}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-8">
        {/* Top Row: Framed Map + Connect Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Bekasi Map Card */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2.5 shadow-sm flex flex-col">
            <div className="relative rounded-xl overflow-hidden flex-1 min-h-[300px] lg:min-h-[340px] bg-slate-100 dark:bg-slate-800">
              <div className="absolute top-3.5 left-3.5 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-md pointer-events-none flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#0B1D39] dark:text-white leading-tight">
                    Bekasi, Jawa Barat
                  </p>
                  <p className="text-[11px] text-text-secondary">Indonesia</p>
                </div>
              </div>
              <div className="absolute bottom-3.5 left-3.5 z-10">
                <LocalTimeBadge />
              </div>
              <iframe
                title="Lokasi Bekasi, Jawa Barat"
                src="https://maps.google.com/maps?q=Bekasi,Jawa+Barat&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Connect Cards + Direct Email */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#F97316]/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
                      <SocialBrandIcon platform={social.platform} className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[#0B1D39] dark:text-white leading-tight">
                        {social.label}
                      </h4>
                      <p className="text-xs font-mono text-text-secondary truncate mt-0.5">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#F97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>

            {/* Direct Email & Digital QR Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#F97316]/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profileData.personalDetails.email}`}
                  className="group flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                      {t('Email Langsung', 'Direct Email')}
                    </p>
                    <p className="text-sm font-bold text-[#0B1D39] dark:text-white group-hover:text-[#F97316] truncate mt-0.5 transition-colors">
                      {profileData.personalDetails.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    aria-label={t('Salin alamat email', 'Copy email address')}
                    title={t('Salin Email', 'Copy Email')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-xs font-bold text-[#0B1D39] dark:text-white hover:text-[#F97316] transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span className="hidden xs:inline sm:inline">
                      {copiedEmail ? t('Tersalin', 'Copied') : t('Salin', 'Copy')}
                    </span>
                  </button>
                  <a
                    href={`mailto:${profileData.personalDetails.email}`}
                    aria-label={t('Buka aplikasi email', 'Open email app')}
                    title={t('Kirim Email', 'Send Email')}
                    className="p-2 rounded-xl text-slate-400 hover:text-[#F97316] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="sm:col-span-4 group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#F97316]/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between sm:justify-center gap-3 text-left sm:text-center"
              >
                <div className="flex items-center gap-3 sm:flex-col sm:gap-1.5">
                  <span className="w-10 h-10 rounded-xl bg-[#0B1D39]/5 dark:bg-white/10 text-[#0B1D39] dark:text-white group-hover:text-[#F97316] flex items-center justify-center shrink-0 transition-colors">
                    <QrCode className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0B1D39] dark:text-white">
                      {t('Kartu QR', 'QR Card')}
                    </p>
                    <p className="text-[10px] text-text-secondary sm:hidden">
                      {t('Bagikan profil cepat', 'Quick profile share')}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#F97316] sm:hidden shrink-0" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Row: Contact Form + Real-Time Visitor Comments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-7 shadow-sm space-y-6">
            <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <span className="w-10 h-10 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                <Send className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-[#0B1D39] dark:text-white">
                  {t('Kirim Pesan', 'Send a Message')}
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary mt-0.5 leading-relaxed">
                  {t(
                    'Punya pertanyaan, kebutuhan jaringan, atau tawaran proyek? Silakan kirim pesan di bawah.',
                    'Have a question, network inquiry, or project offer? Feel free to send a message below.'
                  )}
                </p>
              </div>
            </div>
            <ContactForm onNotify={handleNotify} />
          </div>

          <div className="lg:col-span-7">
            <CommentSection onNotify={handleNotify} />
          </div>
        </div>
      </div>

      <DigitalCardModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        onCopySuccess={(msg) => setToast({ type: 'success', message: msg })}
      />
      <ToastNotification toast={toast} onDismiss={handleDismiss} />
    </section>
  );
}
