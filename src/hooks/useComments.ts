import { useCallback, useEffect, useState } from 'react';
import { createComment, fetchComments } from '@/services/commentService';
import { isSupabaseConfigured } from '@/services/supabaseClient';
import type { CreateCommentPayload, VisitorComment } from '@/types/comment.types';

const PAGE_SIZE = 10;
const COMMENT_COOLDOWN_MS = 30_000;
const COMMENT_COOLDOWN_KEY = 'rv_comment_cooldown';

function getRemainingCommentCooldownSec(): number {
  try {
    const last = Number(sessionStorage.getItem(COMMENT_COOLDOWN_KEY) || 0);
    const diff = COMMENT_COOLDOWN_MS - (Date.now() - last);
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  } catch {
    return 0;
  }
}

interface UseCommentsResult {
  comments: VisitorComment[];
  totalCount: number;
  hasMore: boolean;
  isLoading: boolean;
  isLoadingMore: boolean;
  isSubmitting: boolean;
  error: string | null;
  isConfigured: boolean;
  loadMore: () => Promise<void>;
  submitComment: (payload: CreateCommentPayload) => Promise<void>;
  retry: () => Promise<void>;
}

/**
 * Manages fetching, pagination, and creation of visitor comments via commentService.
 */
export function useComments(): UseCommentsResult {
  const [comments, setComments] = useState<VisitorComment[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInitial = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchComments({ page: 0, pageSize: PAGE_SIZE });
      setComments(result.comments);
      setTotalCount(result.totalCount);
      setHasMore(result.hasMore);
      setPage(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat komentar.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitial();
  }, [loadInitial]);

  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore || !isSupabaseConfigured) return;

    const nextPage = page + 1;
    setIsLoadingMore(true);

    try {
      const result = await fetchComments({ page: nextPage, pageSize: PAGE_SIZE });
      setComments((prev) => [...prev, ...result.comments]);
      setTotalCount(result.totalCount);
      setHasMore(result.hasMore);
      setPage(nextPage);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat komentar lainnya.');
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, isLoadingMore, page]);

  const submitComment = useCallback(async (payload: CreateCommentPayload) => {
    const remaining = getRemainingCommentCooldownSec();
    if (remaining > 0) {
      throw new Error(`Mohon tunggu ${remaining} detik sebelum mengirim komentar lagi.`);
    }

    setIsSubmitting(true);
    try {
      const created = await createComment(payload);
      try {
        sessionStorage.setItem(COMMENT_COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore storage failures
      }
      setComments((prev) => [created, ...prev]);
      setTotalCount((prev) => prev + 1);
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return {
    comments,
    totalCount,
    hasMore,
    isLoading,
    isLoadingMore,
    isSubmitting,
    error,
    isConfigured: isSupabaseConfigured,
    loadMore,
    submitComment,
    retry: loadInitial,
  };
}
