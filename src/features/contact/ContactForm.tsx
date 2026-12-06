import { Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { ToastState } from '@/components/ui/ToastNotification';
import { useContactForm } from '@/hooks/useContactForm';

interface ContactFormProps {
  onNotify: (toast: ToastState) => void;
}

/**
 * Contact form ("Hubungi") with validation, hidden honeypot anti-spam, and submit feedback.
 */
export function ContactForm({ onNotify }: ContactFormProps) {
  const {
    senderName,
    setSenderName,
    senderEmail,
    setSenderEmail,
    message,
    setMessage,
    honeypot,
    setHoneypot,
    errors,
    isSubmitting,
    handleSubmit,
  } = useContactForm(onNotify);

  const inputClass =
    'w-full bg-slate-950/70 border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
          Nama
        </label>
        <input
          id="contact-name"
          type="text"
          required
          maxLength={80}
          placeholder="Nama lengkap atau panggilan Anda"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          className={inputClass}
        />
        {errors.senderName && <p className="text-xs text-red-400">{errors.senderName}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          maxLength={120}
          placeholder="nama@contoh.com"
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          className={inputClass}
        />
        {errors.senderEmail && <p className="text-xs text-red-400">{errors.senderEmail}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
          Pesan
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          maxLength={1000}
          placeholder="Tulis pesan atau detail kolaborasi Anda..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full py-3">
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Mengirim...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Kirim Pesan</span>
          </>
        )}
      </Button>
    </form>
  );
}
