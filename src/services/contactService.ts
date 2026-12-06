import { isSupabaseConfigured, supabase } from './supabaseClient';
import type { ContactMessagePayload } from '@/types/contact.types';

/**
 * Submits a contact form message to Supabase and optionally triggers email notification.
 */
export async function submitContactMessage(payload: ContactMessagePayload): Promise<void> {
  // Silently ignore bot submissions that fill the hidden honeypot field
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return;
  }

  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Layanan kontak Supabase belum dikonfigurasi di .env.');
  }

  const senderName = payload.senderName.trim();
  const senderEmail = payload.senderEmail.trim();
  const message = payload.message.trim();

  const { error } = await supabase.from('contact_messages').insert({
    sender_name: senderName,
    sender_email: senderEmail,
    message,
  });

  if (error) {
    throw new Error(error.message || 'Gagal mengirim pesan.');
  }

  // Trigger optional Edge Function for email notification without blocking success
  try {
    await supabase.functions.invoke('notify-contact', {
      body: { senderName, senderEmail, message },
    });
  } catch {
    // Email notification function is optional
  }
}
