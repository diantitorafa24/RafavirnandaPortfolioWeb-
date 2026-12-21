import { Loader2, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/Button';
import type { ToastState } from '@/components/ui/ToastNotification';
import { useContactForm } from '@/hooks/useContactForm';

interface ContactFormProps {
  onNotify: (toast: ToastState) => void;
}

/**
 * Contact form with validation, hidden honeypot anti-spam, and submit feedback.
 */
export function ContactForm({ onNotify }: ContactFormProps) {
  const { t } = useLanguage();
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
    'w-full bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/15 focus:outline-none rounded-xl px-4 py-3 text-sm text-[#0B1D39] dark:text-white placeholder:text-text-secondary/60 transition-all';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
        <label htmlFor="contact-name" className="block text-xs font-semibold text-text-primary">
          {t('Nama', 'Name')}
        </label>
        <input
          id="contact-name"
          type="text"
          required
          maxLength={80}
          placeholder={t('Nama lengkap atau panggilan Anda', 'Your full name or nickname')}
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          className={inputClass}
        />
        {errors.senderName && <p className="text-xs text-red-500">{errors.senderName}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-email" className="block text-xs font-semibold text-text-primary">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          maxLength={120}
          placeholder={t('nama@contoh.com', 'name@example.com')}
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          className={inputClass}
        />
        {errors.senderEmail && <p className="text-xs text-red-500">{errors.senderEmail}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-semibold text-text-primary">
          {t('Pesan', 'Message')}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          maxLength={1000}
          placeholder={t(
            'Tulis pesan atau detail kolaborasi Anda...',
            'Write your message or collaboration details...'
          )}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 bg-[#F97316] hover:bg-[#ea580c] text-white border-0 shadow-sm"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('Mengirim...', 'Sending...')}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{t('Kirim Pesan', 'Send Message')}</span>
          </>
        )}
      </Button>
    </form>
  );
}
