-- Admin Dashboard Schema & Storage Policies for Rafavirnanda Portfolio
-- Jalankan SQL ini satu kali di Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)

-- 1. Site Settings (Hero & About Photo URLs)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  hero_avatar_url TEXT,
  about_avatar_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.site_settings (id)
VALUES ('default')
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage site_settings" ON public.site_settings;
CREATE POLICY "Authenticated manage site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 2. Dynamic Projects
CREATE TABLE IF NOT EXISTS public.portfolio_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Web Application',
  status TEXT NOT NULL DEFAULT 'Production',
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  features TEXT[] NOT NULL DEFAULT '{}',
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  thumbnail_url TEXT NOT NULL,
  live_url TEXT,
  repo_url TEXT,
  year TEXT NOT NULL DEFAULT '2026',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read portfolio_projects" ON public.portfolio_projects;
CREATE POLICY "Public read portfolio_projects"
  ON public.portfolio_projects FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage portfolio_projects" ON public.portfolio_projects;
CREATE POLICY "Authenticated manage portfolio_projects"
  ON public.portfolio_projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 3. Dynamic Certificates
CREATE TABLE IF NOT EXISTS public.portfolio_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  certificate_number TEXT NOT NULL,
  issue_date TEXT NOT NULL,
  verify_url TEXT NOT NULL,
  image_url TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.portfolio_certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read portfolio_certificates" ON public.portfolio_certificates;
CREATE POLICY "Public read portfolio_certificates"
  ON public.portfolio_certificates FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage portfolio_certificates" ON public.portfolio_certificates;
CREATE POLICY "Authenticated manage portfolio_certificates"
  ON public.portfolio_certificates FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 4. Admin Moderation Policies for existing contact_messages & comments
DROP POLICY IF EXISTS "Authenticated read contact_messages" ON public.contact_messages;
CREATE POLICY "Authenticated read contact_messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated delete contact_messages" ON public.contact_messages;
CREATE POLICY "Authenticated delete contact_messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated delete comments" ON public.comments;
CREATE POLICY "Authenticated delete comments"
  ON public.comments FOR DELETE
  TO authenticated
  USING (true);

-- 5. Storage Bucket for Admin Media Uploads (Hero, About, Projects, Certificates, Gallery)
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read portfolio-media" ON storage.objects;
CREATE POLICY "Public read portfolio-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Authenticated upload portfolio-media" ON storage.objects;
CREATE POLICY "Authenticated upload portfolio-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Authenticated delete portfolio-media" ON storage.objects;
CREATE POLICY "Authenticated delete portfolio-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio-media');
