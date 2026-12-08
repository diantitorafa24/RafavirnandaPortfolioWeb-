import { useCallback, useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { ContactForm } from './ContactForm';
import { FindMeCardList } from './FindMeCardList';
import { CommentSection } from './CommentSection';

/**
 * Contact & Guestbook section matching ryhar.my.id monochrome aesthetic
 * with Supabase-backed contact form and real-time visitor comments.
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
      className="scroll-mt-20 w-full max-w-7xl mx-auto py-20 md:py-28 px-6 md:px-12 bg-background border-t border-text-secondary/10"
    >
      <SectionHeader eyebrow="Get In Touch" title="Contact Me" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact Form & Find Me */}
        <div className="lg:col-span-5 bg-thirdary/60 border border-text-secondary/15 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-text-primary">Send a Message</h3>
            <p className="text-sm text-text-secondary">
              Punya pertanyaan, kebutuhan jaringan, atau tawaran proyek? Silakan kirim pesan di bawah.
            </p>
          </div>

          <ContactForm onNotify={handleNotify} />
          <FindMeCardList />
        </div>

        {/* Right Column: Guestbook / Komentar (N) */}
        <div className="lg:col-span-7">
          <CommentSection onNotify={handleNotify} />
        </div>
      </div>

      <ToastNotification toast={toast} onDismiss={handleDismiss} />
    </section>
  );
}
