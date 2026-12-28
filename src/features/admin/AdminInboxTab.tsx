import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCheck, Mail, MessageSquare, RefreshCw, Reply, Search, Trash2 } from 'lucide-react';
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
  const [msgFilter, setMsgFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [msgQuery, setMsgQuery] = useState('');
  const [commentQuery, setCommentQuery] = useState('');

  const filteredMessages = useMemo(() => {
    const q = msgQuery.trim().toLowerCase();
    return messages.filter((m) => {
      if (msgFilter === 'unread' && m.is_read) return false;
      if (msgFilter === 'read' && !m.is_read) return false;
      if (!q) return true;
      return (
        m.sender_name.toLowerCase().includes(q) ||
        m.sender_email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, msgFilter, msgQuery]);

  const filteredComments = useMemo(() => {
    const q = commentQuery.trim().toLowerCase();
    if (!q) return comments;
    return comments.filter(
      (c) => c.author_name.toLowerCase().includes(q) || c.content.toLowerCase().includes(q)
    );
  }, [comments, commentQuery]);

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

  const handleMarkAllRead = async () => {
    const unread = messages.filter((m) => !m.is_read);
    if (unread.length === 0) return;
    try {
      await Promise.all(unread.map((m) => markContactMessageRead(m.id, true)));
      setMessages((prev) => {
        const next = prev.map((m) => ({ ...m, is_read: true }));
        syncUnread(next);
        return next;
      });
      onNotify('success', `${unread.length} pesan ditandai sudah dibaca.`);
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#F97316]" />
            <h3 className="text-lg font-bold text-[#0B1D39] dark:text-white">
              Pesan Masuk ({messages.length})
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void handleMarkAllRead()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F97316] text-white text-[11px] font-bold hover:bg-[#ea580c] transition-colors"
                title="Tandai semua sudah dibaca"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{unreadCount} Baru • Tandai Dibaca</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void loadAll()}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-text-secondary hover:text-[#F97316] transition-colors"
              title="Muat ulang"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={msgQuery}
              onChange={(e) => setMsgQuery(e.target.value)}
              placeholder="Cari nama, email, atau isi pesan..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
          </div>
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'unread', label: 'Belum Dibaca' },
                { id: 'read', label: 'Dibaca' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMsgFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  msgFilter === tab.id
                    ? 'bg-text-primary text-background border-text-primary'
                    : 'border-text-secondary/20 text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredMessages.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center">
            {messages.length === 0 ? 'Belum ada pesan masuk.' : 'Tidak ada pesan sesuai filter.'}
          </p>
        ) : (
          <div className="space-y-3 max-h-[520px] overflow-y-auto custom-scrollbar pr-1">
            {filteredMessages.map((msg) => (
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
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={commentQuery}
            onChange={(e) => setCommentQuery(e.target.value)}
            placeholder="Cari komentar atau nama..."
            className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
        </div>

        {filteredComments.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center">
            {comments.length === 0 ? 'Belum ada komentar.' : 'Tidak ada komentar cocok.'}
          </p>
        ) : (
          <div className="space-y-3 max-h-[520px] overflow-y-auto custom-scrollbar pr-1">
            {filteredComments.map((comment) => (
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
