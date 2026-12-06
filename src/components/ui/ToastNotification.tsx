import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ToastState {
  type: 'success' | 'error';
  message: string;
}

interface ToastNotificationProps {
  toast: ToastState | null;
  onDismiss: () => void;
  durationMs?: number;
}

/**
 * Accessible floating toast notification for form submission and action feedback.
 */
export function ToastNotification({
  toast,
  onDismiss,
  durationMs = 4500,
}: ToastNotificationProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, durationMs);
    return () => window.clearTimeout(timer);
  }, [toast, durationMs, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'fixed bottom-6 right-6 z-[60] flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl max-w-sm',
        isSuccess
          ? 'bg-emerald-950/85 border-emerald-500/30 text-emerald-100'
          : 'bg-red-950/85 border-red-500/30 text-red-100'
      )}
    >
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
      ) : (
        <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
      )}
      <p className="text-sm leading-snug">{toast.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="ml-1 p-1 rounded-lg hover:bg-white/10 text-current/70 hover:text-current transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
