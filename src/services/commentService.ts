import { isSupabaseConfigured, supabase } from './supabaseClient';
import { validateAvatarFile } from '@/utils/imageValidation';
import type {
  CreateCommentPayload,
  FetchCommentsResult,
  VisitorComment,
} from '@/types/comment.types';

const AVATAR_BUCKET = 'comment-avatars';

interface FetchCommentsParams {
  page: number;
  pageSize: number;
}

/**
 * Fetches paginated visitor comments ordered newest-first.
 */
export async function fetchComments({
  page,
  pageSize,
}: FetchCommentsParams): Promise<FetchCommentsResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { comments: [], totalCount: 0, hasMore: false };
  }

  const from = page * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from('comments')
    .select('id, author_name, content, avatar_url, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    throw new Error(error.message || 'Gagal memuat komentar.');
  }

  const comments = (data ?? []) as VisitorComment[];
  const totalCount = count ?? comments.length;
  const hasMore = from + comments.length < totalCount;

  return { comments, totalCount, hasMore };
}

/**
 * Validates and uploads a visitor profile photo to Supabase Storage.
 */
export async function uploadCommentAvatar(file: File): Promise<string> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Koneksi Supabase belum dikonfigurasi.');
  }

  const validation = validateAvatarFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const filePath = `${crypto.randomUUID()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from(AVATAR_BUCKET)
    .upload(filePath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Gagal mengunggah foto profil.');
  }

  const { data } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

/**
 * Creates a new visitor comment, optionally uploading an avatar image first.
 */
export async function createComment(payload: CreateCommentPayload): Promise<VisitorComment> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Koneksi Supabase belum dikonfigurasi di .env.');
  }

  const authorName = payload.authorName.trim();
  const content = payload.content.trim();

  if (!authorName || authorName.length > 50) {
    throw new Error('Nama wajib diisi (maksimal 50 karakter).');
  }
  if (!content || content.length > 500) {
    throw new Error('Komentar wajib diisi (maksimal 500 karakter).');
  }

  let avatarUrl: string | null = null;
  if (payload.avatarFile) {
    avatarUrl = await uploadCommentAvatar(payload.avatarFile);
  }

  const { data, error } = await supabase
    .from('comments')
    .insert({
      author_name: authorName,
      content,
      avatar_url: avatarUrl,
    })
    .select('id, author_name, content, avatar_url, created_at')
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Gagal mengirim komentar.');
  }

  try {
    void fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'comment', senderName: authorName, message: content }),
    });
  } catch {
    // Optional notification
  }

  return data as VisitorComment;
}
