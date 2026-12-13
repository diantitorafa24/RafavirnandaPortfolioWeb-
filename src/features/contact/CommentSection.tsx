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
    <div className="glass-panel hover-card-lift rounded-2xl p-6 md:p-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-background border border-text-secondary/15 text-text-primary">
          <MessageSquare className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-bold text-text-primary">
          {t('Komentar', 'Comments')}{' '}
          <span className="font-mono text-sm text-text-secondary">({totalCount})</span>
        </h3>
      </div>

      <CommentForm isSubmitting={isSubmitting} onSubmit={submitComment} onNotify={onNotify} />

      <div className="pt-4 border-t border-text-secondary/15">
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
