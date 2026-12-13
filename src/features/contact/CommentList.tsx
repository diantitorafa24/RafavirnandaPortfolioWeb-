import { AlertCircle, Loader2, MessageSquareOff, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/Button';
import type { VisitorComment } from '@/types/comment.types';
import { CommentItem } from './CommentItem';

interface CommentListProps {
  comments: VisitorComment[];
  hasMore: boolean;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  isConfigured: boolean;
  onLoadMore: () => Promise<void>;
  onRetry: () => Promise<void>;
}

/**
 * Scrollable list of visitor comments handling loading, error, empty, and pagination states.
 */
export function CommentList({
  comments,
  hasMore,
  isLoading,
  isLoadingMore,
  error,
  isConfigured,
  onLoadMore,
  onRetry,
}: CommentListProps) {
  const { t } = useLanguage();

  if (!isConfigured) {
    return (
      <div className="rounded-xl border border-dashed border-text-secondary/25 bg-background p-6 text-center space-y-1.5">
        <p className="text-sm font-semibold text-text-primary">
          {t('Supabase Belum Terhubung', 'Supabase Not Connected')}
        </p>
        <p className="text-xs text-text-secondary">
          {t(
            'Konfigurasi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum diatur.',
            'VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not configured.'
          )}
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-10 text-sm text-text-secondary">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>{t('Memuat komentar...', 'Loading comments...')}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/25 bg-red-500/10 p-6 text-center space-y-3">
        <div className="flex items-center justify-center gap-2 text-red-500 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => void onRetry()}>
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t('Coba Lagi', 'Try Again')}</span>
        </Button>
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="rounded-xl border border-text-secondary/10 bg-background p-8 text-center space-y-2">
        <MessageSquareOff className="w-6 h-6 text-text-secondary mx-auto" />
        <p className="text-sm text-text-secondary">
          {t(
            'Belum ada komentar. Jadilah yang pertama menulis!',
            'No comments yet. Be the first to write one!'
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="max-h-[460px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>

      {hasMore && (
        <Button
          type="button"
          variant="outline"
          onClick={() => void onLoadMore()}
          disabled={isLoadingMore}
          className="w-full"
        >
          {isLoadingMore ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t('Memuat...', 'Loading...')}</span>
            </>
          ) : (
            <span>{t('Lihat komentar lainnya', 'Load more comments')}</span>
          )}
        </Button>
      )}
    </div>
  );
}
