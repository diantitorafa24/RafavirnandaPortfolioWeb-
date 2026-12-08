import { useState } from 'react';
import type { VisitorComment } from '@/types/comment.types';
import { formatRelativeTime } from '@/utils/formatRelativeTime';

interface CommentItemProps {
  comment: VisitorComment;
}

/**
 * Renders a single visitor comment with circular avatar (photo or monochrome initial)
 * and XSS-safe plain text content.
 */
export function CommentItem({ comment }: CommentItemProps) {
  const [imgError, setImgError] = useState(false);
  const initial = (comment.author_name.trim().charAt(0) || '?').toUpperCase();

  return (
    <article className="bg-background border border-text-secondary/10 rounded-xl p-4 flex items-start gap-3.5">
      {comment.avatar_url && !imgError ? (
        <img
          src={comment.avatar_url}
          alt={comment.author_name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-10 h-10 rounded-full object-cover border border-text-secondary/20 shrink-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 bg-text-primary text-background"
        >
          {initial}
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-bold text-sm text-text-primary truncate">{comment.author_name}</p>
          <time
            dateTime={comment.created_at}
            className="font-mono text-[11px] text-text-secondary shrink-0"
          >
            {formatRelativeTime(comment.created_at)}
          </time>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap break-words">
          {comment.content}
        </p>
      </div>
    </article>
  );
}
