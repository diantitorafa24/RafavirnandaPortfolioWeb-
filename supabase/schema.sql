-- ============================================================================
-- Supabase Schema & RLS Policies for Rafavirnanda Portfolio
-- Jalankan skrip ini pada Supabase SQL Editor.
-- ============================================================================

-- 1. Tabel Komentar Pengunjung
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(50) NOT NULL CHECK (char_length(trim(author_name)) >= 1),
  content VARCHAR(500) NOT NULL CHECK (char_length(trim(content)) >= 1),
  avatar_url TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_comments_created_at
  ON public.comments (created_at DESC);

-- 2. Tabel Pesan Kontak
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name VARCHAR(80) NOT NULL CHECK (char_length(trim(sender_name)) >= 2),
  sender_email VARCHAR(120) NOT NULL,
  message VARCHAR(1000) NOT NULL CHECK (char_length(trim(message)) >= 10),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Grant & Row Level Security (RLS)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT ON public.comments TO anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;

ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read comments"
  ON public.comments FOR SELECT
  USING (true);

CREATE POLICY "Public can insert comments"
  ON public.comments FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Public can insert contact messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

-- 4. Storage Bucket untuk Avatar Komentar (Maks. 5 MB)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'comment-avatars',
  'comment-avatars',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read comment avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'comment-avatars');

CREATE POLICY "Public can upload comment avatars"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'comment-avatars');
