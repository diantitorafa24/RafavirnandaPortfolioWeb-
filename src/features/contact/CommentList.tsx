import { AlertCircle, Loader2, MessageSquareOff, RotateCcw } from 'lucide-react';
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
  if (!isConfigured) {
    return (
      <div className="rounded-xl border border-dashed border-white/15 bg-slate-950/50 p-6 text-center space-y-1.5">
        <p className="text-sm font-medium text-slate-200">Supabase Belum Terhubung</p>
        <p className="text-xs text-slate-400">
          Isi <code className="font-mono text-blue-300">VITE_SUPABASE_URL</code> dan{' '}
          <code className="font-mono text-blue-300">VITE_SUPABASE_ANON_KEY</code> di file{' '}
          <code className="font-mono text-slate-300">.env</code> untuk mengaktifkan komentar
          real-time.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-400">
        <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
        <span>Memuat komentar...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-6 text-center space-y-3">
        <div className="flex items-center justify-center gap-2 text-red-300 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => void onRetry()}>
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Coba Lagi</span>
        </Button>
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="rounded-xl border border-white/5 bg-slate-900/40 p-8 text-center space-y-2">
        <MessageSquareOff className="w-6 h-6 text-slate-500 mx-auto" />
        <p className="text-sm text-slate-400">Belum ada komentar. Jadilah yang pertama menulis!</p>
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
              <span>Memuat...</span>
            </>
          ) : (
            <span>Lihat komentar lainnya</span>
          )}
        </Button>
      )}
    </div>
  );
}
