import { useCallback, useEffect, useState } from 'react';
import { CheckCheck, Mail, MessageSquare, Reply, Trash2 } from 'lucide-react';
import {
  deleteContactMessage,
  deleteVisitorComment,
  fetchContactMessages,
  markContactMessageRead,
} from '@/services/adminService';
import { fetchComments } from '@/services/commentService';
import type { AdminContactMessage } from '@/types/admin.types';
import type { VisitorComment } from '@/types/comment.types';
import { formatRelativeTime } from '@/utils/formatRelativeTime';

interface AdminInboxTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
  onUnreadCountChange?: (count: number) => void;
}

export function AdminInboxTab({ onNotify, onUnreadCountChange }: AdminInboxTabProps) {
  const [messages, setMessages] = useState<AdminContactMessage[]>([]);
  const [comments, setComments] = useState<VisitorComment[]>([]);
  const [loading, setLoading] = useState(true);

  const syncUnread = useCallback(
    (nextMessages: AdminContactMessage[]) => {
      onUnreadCountChange?.(nextMessages.filter((m) => !m.is_read).length);
    },
    [onUnreadCountChange]
  );

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [msgs, commResult] = await Promise.all([
        fetchContactMessages(),
        fetchComments({ page: 0, pageSize: 30 }),
      ]);
      setMessages(msgs);
      syncUnread(msgs);
      setComments(commResult.comments);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal memuat inbox.');
    } finally {
      setLoading(false);
    }
  }, [onNotify, syncUnread]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleToggleRead = async (msg: AdminContactMessage) => {
    try {
      await markContactMessageRead(msg.id, !msg.is_read);
      setMessages((prev) => {
        const next = prev.map((m) => (m.id === msg.id ? { ...m, is_read: !msg.is_read } : m));
        syncUnread(next);
        return next;
      });
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal memperbarui status.');
    }
  };

  const handleDeleteMsg = async (id: string) => {
    try {
      await deleteContactMessage(id);
      setMessages((prev) => {
        const next = prev.filter((m) => m.id !== id);
        syncUnread(next);
        return next;
      });
      onNotify('success', 'Pesan dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus pesan.');
    }
  };

  const handleDeleteComment = async (id: string) => {
    try {
      await deleteVisitorComment(id);
      setComments((prev) => prev.filter((c) => c.id !== id));
      onNotify('success', 'Komentar dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus komentar.');
    }
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-center text-sm text-text-secondary">
        Memuat pesan dan komentar...
      </div>
    );
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-text-primary" />
            <h3 className="text-lg font-bold text-text-primary">Pesan Masuk ({messages.length})</h3>
          </div>
          {unreadCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-text-primary text-background text-[11px] font-bold">
              {unreadCount} Baru
            </span>
          )}
        </div>

        {messages.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center">Belum ada pesan masuk.</p>
        ) : (
          <div className="space-y-3 max-h-[520px] overflow-y-auto custom-scrollbar pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded-xl border space-y-2 ${
                  msg.is_read
                    ? 'border-text-secondary/15 bg-background/50'
                    : 'border-text-primary/40 bg-background/90'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                      )}
                      <p className="text-sm font-bold text-text-primary">{msg.sender_name}</p>
                    </div>
                    <p className="text-xs font-mono text-text-secondary">
                      {msg.sender_email} &bull; {formatRelativeTime(msg.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <a
                      href={`mailto:${msg.sender_email}?subject=${encodeURIComponent(
                        `Balasan untuk ${msg.sender_name} — Rafavirnanda`
                      )}`}
                      className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-text-secondary/10 rounded-lg"
                      title="Balas lewat Email"
                    >
                      <Reply className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleToggleRead(msg)}
                      className={`p-1.5 rounded-lg ${
                        msg.is_read
                          ? 'text-emerald-500 bg-emerald-500/10'
                          : 'text-text-secondary hover:text-text-primary hover:bg-text-secondary/10'
                      }`}
                      title={msg.is_read ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'}
                    >
                      <CheckCheck className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteMsg(msg.id)}
                      className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                      aria-label="Hapus pesan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-text-primary" />
          <h3 className="text-lg font-bold text-text-primary">
            Moderasi Komentar ({comments.length})
          </h3>
        </div>
        {comments.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center">Belum ada komentar.</p>
        ) : (
          <div className="space-y-3 max-h-[520px] overflow-y-auto custom-scrollbar pr-1">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="p-4 rounded-xl border border-text-secondary/15 bg-background/60 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-text-primary">{comment.author_name}</p>
                    <p className="text-[11px] font-mono text-text-secondary">
                      {formatRelativeTime(comment.created_at)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteComment(comment.id)}
                    className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                    aria-label="Hapus komentar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">{comment.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
