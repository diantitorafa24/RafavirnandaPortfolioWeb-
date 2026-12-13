import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Loader2, Send, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/Button';
import type { ToastState } from '@/components/ui/ToastNotification';
import type { CreateCommentPayload } from '@/types/comment.types';
import { formatFileSize, validateAvatarFile } from '@/utils/imageValidation';

interface CommentFormProps {
  isSubmitting: boolean;
  onSubmit: (payload: CreateCommentPayload) => Promise<void>;
  onNotify: (toast: ToastState) => void;
}

/**
 * Visitor comment submission form with optional 5 MB profile image upload and preview.
 */
export function CommentForm({ isSubmitting, onSubmit, onNotify }: CommentFormProps) {
  const { t } = useLanguage();
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const clearAvatar = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setAvatarFile(null);
    setPreviewUrl(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = validateAvatarFile(file);
    if (!validation.valid) {
      setFileError(validation.error ?? 'File tidak valid.');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setFileError(null);
    setAvatarFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!authorName.trim() || !content.trim()) {
      onNotify({ type: 'error', message: 'Nama dan komentar wajib diisi.' });
      return;
    }

    try {
      await onSubmit({ authorName, content, avatarFile });
      setAuthorName('');
      setContent('');
      clearAvatar();
      onNotify({ type: 'success', message: 'Komentar Anda berhasil ditambahkan!' });
    } catch (err) {
      onNotify({
        type: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim komentar.',
      });
    }
  };

  const inputClass =
    'w-full bg-background border border-text-secondary/20 focus:border-text-primary focus:outline-none rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 transition-colors';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="comment-author" className="block text-xs font-semibold text-text-primary">
          {t('Nama', 'Name')}
        </label>
        <input
          id="comment-author"
          type="text"
          required
          maxLength={50}
          placeholder={t('Nama Anda', 'Your name')}
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="comment-content" className="block text-xs font-semibold text-text-primary">
            {t('Komentar', 'Comment')}
          </label>
          <span className="font-mono text-[11px] text-text-secondary">{content.length}/500</span>
        </div>
        <textarea
          id="comment-content"
          rows={3}
          required
          maxLength={500}
          placeholder={t(
            'Tulis komentar atau sapaan di sini...',
            'Write a comment or greeting here...'
          )}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-semibold text-text-primary">
          {t('Foto Profil (Opsional)', 'Profile Photo (Optional)')}
        </span>
        {!avatarFile || !previewUrl ? (
          <label
            htmlFor="comment-avatar-upload"
            className="flex items-center gap-3.5 border border-dashed border-text-secondary/30 hover:border-text-primary rounded-xl p-4 cursor-pointer bg-background transition-colors"
          >
            <div className="p-2.5 rounded-lg bg-thirdary border border-text-secondary/15 text-text-primary shrink-0">
              <ImagePlus className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-text-primary">
                {t('Pilih Foto Profil (Opsional)', 'Choose Profile Photo (Optional)')}
              </p>
              <p className="text-[11px] text-text-secondary">
                JPG, PNG, WEBP &bull; {t('Maks. 5 MB', 'Max. 5 MB')}
              </p>
            </div>
            <input
              ref={fileInputRef}
              id="comment-avatar-upload"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        ) : (
          <div className="flex items-center justify-between gap-3 p-3 rounded-xl border border-text-secondary/20 bg-background">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={previewUrl}
                alt="Preview foto profil"
                className="w-12 h-12 rounded-full object-cover border border-text-secondary/20 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-text-primary truncate">
                  {avatarFile.name}
                </p>
                <p className="font-mono text-[11px] text-text-secondary">
                  {formatFileSize(avatarFile.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearAvatar}
              aria-label="Hapus foto profil"
              className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-thirdary transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {fileError && <p className="text-xs text-red-500">{fileError}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full py-3.5">
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('Mengirim Komentar...', 'Posting Comment...')}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{t('Kirim Komentar', 'Post Comment')}</span>
          </>
        )}
      </Button>
    </form>
  );
}
