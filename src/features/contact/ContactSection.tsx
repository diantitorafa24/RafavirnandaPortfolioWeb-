import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Instagram, Mail, MapPin, MessageCircle, Music2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { profileData, type SocialLink } from '@/data/profileData';
import { ContactForm } from './ContactForm';
import { CommentSection } from './CommentSection';

function getPlatformIcon(platform: SocialLink['platform']) {
  const cls = 'w-5 h-5 text-text-primary';
  switch (platform) {
    case 'GitHub':
      return <Github className={cls} />;
    case 'Instagram':
      return <Instagram className={cls} />;
    case 'TikTok':
      return <Music2 className={cls} />;
    case 'WhatsApp':
      return <MessageCircle className={cls} />;
    case 'Email':
      return <Mail className={cls} />;
  }
}

/**
 * Contact Me section matching ryhar.my.id's map + social cards grid,
 * paired with Supabase-backed Contact Form and Real-Time Visitor Comments.
 */
export function ContactSection() {
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleNotify = useCallback((nextToast: ToastState) => {
    setToast(nextToast);
  }, []);

  const handleDismiss = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <section
      id="contacts"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative overflow-hidden border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow="Get In Touch" title="Contact Me" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-12">
        {/* Top Row: Map & Connect Cards (matching ryhar.my.id) */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(10px)', y: -24, scale: 0.98 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Bekasi Map Card */}
          <div className="bg-background border border-text-secondary/20 rounded-3xl overflow-hidden h-[360px] lg:h-auto min-h-[360px] shadow-xl hover:border-text-primary transition-colors duration-500 relative group">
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
                className="group bg-background border border-text-secondary/20 rounded-2xl p-4 sm:p-6 flex items-center justify-center sm:justify-between hover:border-text-primary hover:bg-text-secondary/5 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-text-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                    {getPlatformIcon(social.platform)}
                  </div>
                  <div className="hidden sm:block">
                    <h4 className="text-lg font-bold text-text-primary">{social.label}</h4>
                    <p className="text-sm font-mono text-text-secondary">{social.handle}</p>
                  </div>
                </div>
                <ArrowUpRight className="hidden sm:block w-5 h-5 text-text-secondary group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Bottom Row: Supabase Contact Form + Real-Time Guestbook Comments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-thirdary/60 border border-text-secondary/15 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-text-primary">Send a Message</h3>
              <p className="text-sm text-text-secondary">
                Punya pertanyaan, kebutuhan jaringan, atau tawaran proyek? Silakan kirim pesan di
                bawah.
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
