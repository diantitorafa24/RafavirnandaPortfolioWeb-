import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcon';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { profileData } from '@/data/profileData';
import { ContactForm } from './ContactForm';
import { CommentSection } from './CommentSection';

/**
 * Contact Me section matching ryhar.my.id's map + social cards grid,
 * paired with Supabase-backed Contact Form and Real-Time Visitor Comments.
 */
export function ContactSection() {
  const { t } = useLanguage();
  const [toast, setToast] = useState<ToastState | null>(null);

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

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-12">
        {/* Top Row: Map & Connect Cards (matching ryhar.my.id) */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Bekasi Map Card */}
          <div className="glass-panel hover-card-lift rounded-3xl overflow-hidden h-[360px] lg:h-auto min-h-[360px] relative group">
            <div className="absolute top-4 left-4 z-10 bg-background/90 backdrop-blur-md px-4 py-2 rounded-xl border border-text-secondary/20 shadow-lg pointer-events-none flex items-center gap-2">
              <MapPin className="w-4 h-4 text-text-primary shrink-0" />
              <div>
                <p className="text-sm font-bold text-text-primary">Bekasi, Jawa Barat</p>
                <p className="text-xs font-medium text-text-secondary">Indonesia</p>
              </div>
            </div>
            <iframe
              title="Lokasi Bekasi, Jawa Barat"
              src="https://maps.google.com/maps?q=Bekasi,Jawa+Barat&t=&z=12&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Connect Cards */}
          <div className="grid grid-cols-2 sm:flex sm:flex-col gap-4">
            {profileData.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-shard hover-card-lift rounded-2xl p-4 sm:p-6 flex items-center justify-center sm:justify-between gap-3"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-text-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <SocialBrandIcon platform={social.platform} className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm sm:text-lg font-bold text-text-primary leading-tight">
                      {social.label}
                    </h4>
                    <p className="text-xs sm:text-sm font-mono text-text-secondary truncate max-w-[120px] sm:max-w-none">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="hidden sm:block w-5 h-5 text-text-secondary group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Bottom Row: Supabase Contact Form + Real-Time Guestbook Comments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 glass-panel hover-card-lift rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-text-primary">{t('Kirim Pesan', 'Send a Message')}</h3>
              <p className="text-sm text-text-secondary">
                {t(
                  'Punya pertanyaan, kebutuhan jaringan, atau tawaran proyek? Silakan kirim pesan di bawah.',
                  'Have a question, network inquiry, or project offer? Feel free to send a message below.'
                )}
              </p>
            </div>
            <ContactForm onNotify={handleNotify} />
          </div>

          <div className="lg:col-span-7">
            <CommentSection onNotify={handleNotify} />
          </div>
        </div>
      </div>

      <ToastNotification toast={toast} onDismiss={handleDismiss} />
    </section>
  );
}
