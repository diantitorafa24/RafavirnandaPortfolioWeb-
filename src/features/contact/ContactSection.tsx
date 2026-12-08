import { useCallback, useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { ContactForm } from './ContactForm';
import { FindMeCardList } from './FindMeCardList';
import { CommentSection } from './CommentSection';

/**
 * Contact & Visitor Comments section in a 2-column desktop layout.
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
    <section id="contact" className="scroll-mt-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 sm:py-24 space-y-12">
      <SectionHeader
        eyebrow="Contact"
        title="Terhubung & Buku Tamu"
        description="Kirim pesan langsung untuk kolaborasi, atau tinggalkan komentar di buku tamu pengunjung."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Hubungi & Find Me */}
        <div className="lg:col-span-5 bg-[#0B1120]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-semibold text-slate-100">Hubungi</h3>
            <p className="text-sm text-slate-400">
              Punya pertanyaan atau tawaran proyek? Silakan kirim pesan di bawah.
            </p>
          </div>

          <ContactForm onNotify={handleNotify} />
          <FindMeCardList />
        </div>

        {/* Right Column: Komentar (N) */}
        <div className="lg:col-span-7">
          <CommentSection onNotify={handleNotify} />
        </div>
      </div>

      <ToastNotification toast={toast} onDismiss={handleDismiss} />
    </section>
  );
}
