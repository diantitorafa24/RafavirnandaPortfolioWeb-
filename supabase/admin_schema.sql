-- Admin Dashboard Schema, Visitor Analytics & Owner-Only RLS Policies
-- Jalankan SQL ini di Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)
-- Aman dijalankan ulang (idempotent). Hanya akun pemilik (diantitorafa24@gmail.com) yang bisa mengelola data admin.

-- 1. Site Settings (Foto Profil, Bio, Status & CV)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  hero_avatar_url TEXT,
  about_avatar_url TEXT,
  short_name TEXT,
  hero_bio TEXT,
  who_am_i TEXT,
  my_approach TEXT,
  status_text TEXT,
  cv_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS short_name TEXT;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS hero_bio TEXT;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS who_am_i TEXT;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS my_approach TEXT;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS status_text TEXT;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS cv_url TEXT;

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
DROP POLICY IF EXISTS "Owner manage site_settings" ON public.site_settings;
CREATE POLICY "Owner manage site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

-- 2. Dynamic Projects (with Featured flag)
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
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.portfolio_projects ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read portfolio_projects" ON public.portfolio_projects;
CREATE POLICY "Public read portfolio_projects"
  ON public.portfolio_projects FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage portfolio_projects" ON public.portfolio_projects;
DROP POLICY IF EXISTS "Owner manage portfolio_projects" ON public.portfolio_projects;
CREATE POLICY "Owner manage portfolio_projects"
  ON public.portfolio_projects FOR ALL
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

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
DROP POLICY IF EXISTS "Owner manage portfolio_certificates" ON public.portfolio_certificates;
CREATE POLICY "Owner manage portfolio_certificates"
  ON public.portfolio_certificates FOR ALL
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

-- 4. Dynamic Work Experience
CREATE TABLE IF NOT EXISTS public.portfolio_experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL,
  organization TEXT NOT NULL,
  location TEXT NOT NULL,
  period TEXT NOT NULL,
  summary TEXT NOT NULL,
  skills TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.portfolio_experiences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read portfolio_experiences" ON public.portfolio_experiences;
CREATE POLICY "Public read portfolio_experiences"
  ON public.portfolio_experiences FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Owner manage portfolio_experiences" ON public.portfolio_experiences;
CREATE POLICY "Owner manage portfolio_experiences"
  ON public.portfolio_experiences FOR ALL
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

-- 5. Dynamic Tech Stack / Skills
CREATE TABLE IF NOT EXISTS public.portfolio_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Web Development',
  icon_name TEXT NOT NULL DEFAULT 'Code2',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.portfolio_skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read portfolio_skills" ON public.portfolio_skills;
CREATE POLICY "Public read portfolio_skills"
  ON public.portfolio_skills FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Owner manage portfolio_skills" ON public.portfolio_skills;
CREATE POLICY "Owner manage portfolio_skills"
  ON public.portfolio_skills FOR ALL
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

-- 6. Visitor Analytics (site_visits)
CREATE TABLE IF NOT EXISTS public.site_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL DEFAULT '/',
  referrer TEXT NOT NULL DEFAULT 'Direct',
  device_type TEXT NOT NULL DEFAULT 'Desktop',
  browser TEXT NOT NULL DEFAULT 'Other',
  screen_size TEXT NOT NULL DEFAULT '-',
  visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_site_visits_visited_at ON public.site_visits (visited_at DESC);

ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert site_visits" ON public.site_visits;
CREATE POLICY "Public insert site_visits"
  ON public.site_visits FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Owner read site_visits" ON public.site_visits;
CREATE POLICY "Owner read site_visits"
  ON public.site_visits FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

DROP POLICY IF EXISTS "Owner delete site_visits" ON public.site_visits;
CREATE POLICY "Owner delete site_visits"
  ON public.site_visits FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

-- 7. Owner-Only Moderation & Read Status for contact_messages & comments
ALTER TABLE public.contact_messages ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT false;

DROP POLICY IF EXISTS "Authenticated read contact_messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Owner read contact_messages" ON public.contact_messages;
CREATE POLICY "Owner read contact_messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

DROP POLICY IF EXISTS "Owner update contact_messages" ON public.contact_messages;
CREATE POLICY "Owner update contact_messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

DROP POLICY IF EXISTS "Authenticated delete contact_messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Owner delete contact_messages" ON public.contact_messages;
CREATE POLICY "Owner delete contact_messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

DROP POLICY IF EXISTS "Authenticated delete comments" ON public.comments;
DROP POLICY IF EXISTS "Owner delete comments" ON public.comments;
CREATE POLICY "Owner delete comments"
  ON public.comments FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com');

-- 8. Explicit Table Grants
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.site_settings, public.portfolio_projects, public.portfolio_certificates, public.portfolio_experiences, public.portfolio_skills TO anon, authenticated;
GRANT ALL ON public.site_settings, public.portfolio_projects, public.portfolio_certificates, public.portfolio_experiences, public.portfolio_skills TO authenticated;
GRANT INSERT ON public.site_visits TO anon, authenticated;
GRANT SELECT, DELETE ON public.site_visits TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT DELETE ON public.comments TO authenticated;

-- 9. Storage Bucket for Admin Media Uploads (Owner-only write/delete)
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read portfolio-media" ON storage.objects;
CREATE POLICY "Public read portfolio-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Authenticated upload portfolio-media" ON storage.objects;
DROP POLICY IF EXISTS "Owner upload portfolio-media" ON storage.objects;
CREATE POLICY "Owner upload portfolio-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'portfolio-media'
    AND (auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com'
  );

DROP POLICY IF EXISTS "Authenticated delete portfolio-media" ON storage.objects;
DROP POLICY IF EXISTS "Owner delete portfolio-media" ON storage.objects;
CREATE POLICY "Owner delete portfolio-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'portfolio-media'
    AND (auth.jwt() ->> 'email') = 'diantitorafa24@gmail.com'
  );
