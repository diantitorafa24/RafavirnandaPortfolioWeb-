import { useCallback, useRef, useState } from 'react';
import { submitContactMessage } from '@/services/contactService';
import type { ToastState } from '@/components/ui/ToastNotification';

interface ContactFormErrors {
  senderName?: string;
  senderEmail?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 30_000;
const COOLDOWN_KEY = 'rv_contact_cooldown';

function getRemainingCooldownSec(): number {
  try {
    const last = Number(sessionStorage.getItem(COOLDOWN_KEY) || 0);
    const diff = COOLDOWN_MS - (Date.now() - last);
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  } catch {
    return 0;
  }
}

/**
 * Manages contact form state, validation, anti-spam cooldown, and submission.
 */
export function useContactForm(onNotify: (toast: ToastState) => void) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmittedAtRef = useRef<number>(0);

  const validate = useCallback((): boolean => {
    const nextErrors: ContactFormErrors = {};
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      nextErrors.senderName = 'Nama harus antara 2 hingga 80 karakter.';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.senderEmail = 'Format email tidak valid.';
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 1000) {
      nextErrors.message = 'Pesan harus antara 10 hingga 1000 karakter.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [message, senderEmail, senderName]);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      const remainingSec = getRemainingCooldownSec();
      if (Date.now() - lastSubmittedAtRef.current < COOLDOWN_MS || remainingSec > 0) {
        onNotify({
          type: 'error',
          message: `Mohon tunggu ${Math.max(1, remainingSec)} detik sebelum mengirim pesan lagi.`,
        });
        return;
      }

      if (!validate()) return;

      setIsSubmitting(true);
      try {
        await submitContactMessage({
          senderName,
          senderEmail,
          message,
          honeypot,
        });
        const now = Date.now();
        lastSubmittedAtRef.current = now;
        try {
          sessionStorage.setItem(COOLDOWN_KEY, String(now));
        } catch {
          // Ignore storage failures
        }
        setSenderName('');
        setSenderEmail('');
        setMessage('');
        setHoneypot('');
        setErrors({});
        onNotify({
          type: 'success',
          message: 'Pesan berhasil dikirim. Terima kasih sudah menghubungi!',
        });
      } catch (err) {
        onNotify({
          type: 'error',
          message: err instanceof Error ? err.message : 'Gagal mengirim pesan.',
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [honeypot, message, onNotify, senderEmail, senderName, validate]
  );

  return {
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
  };
}
