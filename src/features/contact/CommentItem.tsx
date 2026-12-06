import { useState } from 'react';
import type { VisitorComment } from '@/types/comment.types';
import { formatRelativeTime } from '@/utils/formatRelativeTime';

interface CommentItemProps {
  comment: VisitorComment;
}

const AVATAR_COLORS = [
  'bg-blue-600/80 text-blue-50',
  'bg-emerald-600/80 text-emerald-50',
  'bg-indigo-600/80 text-indigo-50',
  'bg-cyan-600/80 text-cyan-50',
  'bg-amber-600/80 text-amber-50',
];

function getInitialColorClass(name: string): string {
  const code = name.trim().charCodeAt(0) || 0;
  return AVATAR_COLORS[code % AVATAR_COLORS.length];
}

/**
 * Renders a single visitor comment with circular avatar (photo or deterministic initial)
 * and XSS-safe plain text content.
 */
export function CommentItem({ comment }: CommentItemProps) {
  const [imgError, setImgError] = useState(false);
  const initial = (comment.author_name.trim().charAt(0) || '?').toUpperCase();

  return (
    <article className="bg-slate-900/50 border border-white/5 rounded-xl p-4 flex items-start gap-3.5">
      {comment.avatar_url && !imgError ? (
        <img
          src={comment.avatar_url}
          alt={comment.author_name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm shrink-0 ${getInitialColorClass(
            comment.author_name
          )}`}
        >
          {initial}
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-semibold text-sm text-slate-100 truncate">{comment.author_name}</p>
          <time
            dateTime={comment.created_at}
            className="font-mono text-[11px] text-slate-500 shrink-0"
          >
            {formatRelativeTime(comment.created_at)}
          </time>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap break-words">
          {comment.content}
        </p>
      </div>
    </article>
  );
}
