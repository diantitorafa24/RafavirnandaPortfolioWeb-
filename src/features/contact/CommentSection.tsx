import { MessageSquare } from 'lucide-react';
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
    <div className="bg-[#0B1120]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="font-display text-xl font-semibold text-slate-100">
            Komentar{' '}
            <span className="font-mono text-sm text-blue-400">({totalCount})</span>
          </h3>
        </div>
      </div>

      <CommentForm isSubmitting={isSubmitting} onSubmit={submitComment} onNotify={onNotify} />

      <div className="pt-4 border-t border-white/10">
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
