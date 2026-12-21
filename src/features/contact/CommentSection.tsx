import { MessageSquare } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { ToastState } from '@/components/ui/ToastNotification';
import { useComments } from '@/hooks/useComments';
import { CommentForm } from './CommentForm';
import { CommentList } from './CommentList';

interface CommentSectionProps {
  onNotify: (toast: ToastState) => void;
}

/**
 * Visitor comments card with dynamic counter, submission form, and paginated list.
 */
export function CommentSection({ onNotify }: CommentSectionProps) {
  const { t } = useLanguage();
  const {
    comments,
    totalCount,
    hasMore,
    isLoading,
    isLoadingMore,
    isSubmitting,
    error,
    isConfigured,
    loadMore,
    submitComment,
    retry,
  } = useComments();

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-7 shadow-sm space-y-6">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0B1D39] dark:text-white">
              {t('Buku Tamu & Komentar', 'Guestbook & Comments')}
            </h3>
            <p className="text-xs text-text-secondary">
              {t('Tinggalkan pesan atau kesan kunjungan Anda.', 'Leave a note or feedback from your visit.')}
            </p>
          </div>
        </div>
        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[#0B1D39] dark:text-slate-200 border border-slate-200 dark:border-slate-700 shrink-0">
          {totalCount}
        </span>
      </div>

      <CommentForm isSubmitting={isSubmitting} onSubmit={submitComment} onNotify={onNotify} />

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <CommentList
          comments={comments}
          hasMore={hasMore}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          error={error}
          isConfigured={isConfigured}
          onLoadMore={loadMore}
          onRetry={retry}
        />
      </div>
    </div>
  );
}
