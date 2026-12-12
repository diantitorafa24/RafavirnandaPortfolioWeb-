import { useCallback, useEffect, useState } from 'react';
import { Mail, MessageSquare, Trash2 } from 'lucide-react';
import {
  deleteContactMessage,
  deleteVisitorComment,
  fetchContactMessages,
} from '@/services/adminService';
import { fetchComments } from '@/services/commentService';
import type { AdminContactMessage } from '@/types/admin.types';
import type { VisitorComment } from '@/types/comment.types';

interface AdminInboxTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export function AdminInboxTab({ onNotify }: AdminInboxTabProps) {
  const [messages, setMessages] = useState<AdminContactMessage[]>([]);
  const [comments, setComments] = useState<VisitorComment[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [msgs, commResult] = await Promise.all([
        fetchContactMessages(),
        fetchComments({ page: 0, pageSize: 30 }),
      ]);
      setMessages(msgs);
      setComments(commResult.comments);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal memuat inbox.');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleDeleteMsg = async (id: string) => {
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5 text-text-primary" />
          <h3 className="text-lg font-bold text-text-primary">Pesan Masuk ({messages.length})</h3>
        </div>
        {messages.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center">Belum ada pesan masuk.</p>
        ) : (
          <div className="space-y-3 max-h-[480px] overflow-y-auto custom-scrollbar pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="p-4 rounded-xl border border-text-secondary/15 bg-background/60 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-text-primary">{msg.sender_name}</p>
                    <p className="text-xs font-mono text-text-secondary">{msg.sender_email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteMsg(msg.id)}
                    className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                    aria-label="Hapus pesan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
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
          <div className="space-y-3 max-h-[480px] overflow-y-auto custom-scrollbar pr-1">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="p-4 rounded-xl border border-text-secondary/15 bg-background/60 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-text-primary">{comment.author_name}</p>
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
