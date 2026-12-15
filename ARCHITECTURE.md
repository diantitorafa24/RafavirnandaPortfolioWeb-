# Technical Architecture & Folder Structure (ARCHITECTURE.md)

Dokumen ini merancang arsitektur teknis untuk website personal portfolio agar **rapi, modular, mudah di-maintain, dan memiliki penamaan file yang jelas**.

**Document Version:** 2.0.0
**Last Updated:** 2026-12-15
**Changelog v2.0.0:** Sinkronisasi penuh dengan implementasi aktual. Layer 3D (`@react-three/*`) dan notifikasi email Resend dihapus dari stack. Ditambahkan: Admin CMS & RLS `admin_schema.sql`, visitor tracker, i18n (`LanguageContext`), command terminal, easter eggs, dan micro-interactions (Batch 1–4).

---

## 1. Tech Stack

| Layer | Teknologi | Alasan Pemilihan |
|---|---|---|
| **Framework** | React 18 & TypeScript | Type-safety penuh, ekosistem komponen matang, mudah di-refactor. |
| **Build Tool** | Vite | Build super cepat, HMR instan, bundle output optimal. |
| **Styling** | Tailwind CSS + CSS Variables | Konsistensi token desain, tidak ada file CSS yang berantakan. |
| **Animation** | `framer-motion` + CSS keyframes | Scroll reveal, sticky stacking, typewriter, marquee, dan micro-interactions halus + mendukung `prefers-reduced-motion`. |
| **Icons** | `lucide-react` + SVG brand inline | Ikon UI konsisten & *tree-shakeable*; ikon sosial full-color resmi via `SocialBrandIcon.tsx`. |
| **Backend & DB** | Supabase (PostgreSQL + Storage + Auth) | Menyimpan komentar, pesan kontak, konten CMS, foto, dan data kunjungan secara aman tanpa perlu mengelola server manual. |
| **Notifikasi Owner** | Telegram Bot (webhook) | Memberitahu pemilik setiap ada pesan kontak baru (pengganti email Resend dari rancangan v1). |
| **Hosting** | Vercel | Auto-deploy setiap `git push` ke `main`, SSL otomatis, CDN global, SPA rewrite via `vercel.json`. |
| **Routing** | SPA ringan di `src/app/App.tsx` | Mendukung `/` (publik) dan `/admin` (privat, lazy-loaded) tanpa router eksternal. |

> **Catatan:** Layer 3D (`@react-three/fiber`, `drei`, `rapier`, `three`) dari rancangan v1.0.0 **tidak pernah diimplementasi** dan sudah tidak ada di stack. Latar belakang sekarang memakai foto kertas lecek + overlay grid, bukan *cosmic canvas*.

---

## 2. Struktur Folder & Penamaan File (Clean & Self-Documenting)

Prinsip penamaan:
- **Komponen React:** `PascalCase.tsx` dengan nama yang mendeskripsikan peran spesifiknya (contoh: `ProjectDetailModal.tsx`, bukan `Card.tsx` atau `Comp1.tsx`).
- **Hooks:** `camelCase.ts` diawali `use` (contoh: `useComments.ts`, `useActiveSection.ts`).
- **Services / API:** `camelCase.ts` diakhiri `Service` (contoh: `commentService.ts`, `contactService.ts`).
- **Types:** `camelCase.ts` diakhiri `.types.ts` (contoh: `comment.types.ts`, `portfolio.types.ts`).
- **Static Data:** `camelCase.ts` diakhiri `Data.ts` (contoh: `projectsData.ts`, `techStackData.ts`).

```text
Rafavirnanda Portfolio Website/
├── public/
│   ├── images/
│   │   ├── avatar-hero-sticker.png      # Foto cutout bergerigi merah untuk Hero
│   │   ├── avatar-about-default.jpg     # Foto utama bagian About Me
│   │   ├── bg-paper-mobile-{light,dark}.jpg   # Latar kertas lecek (mobile)
│   │   ├── bg-paper-desktop-{light,dark}.jpg  # Latar kertas lecek (desktop)
│   │   └── certificates/                # Gambar sertifikat (fallback statis)
│   └── robots.txt                       # Blokir /admin dari crawler
│
├── src/
│   ├── app/
│   │   ├── App.tsx                      # Root layout, SPA routing (/ & /admin), provider wrapper
│   │   └── main.tsx                     # Entry point React
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx               # Navbar pill glass + terminal button + language toggle + bell
│   │   │   ├── Footer.tsx               # Footer 3 kolom + tombol Back to Top (tanpa link /admin)
│   │   │   ├── Preloader.tsx            # Layar loading awal dengan brand RV
│   │   │   ├── GrainOverlay.tsx         # Lapisan grain halus di atas seluruh halaman (Batch 1)
│   │   │   └── ThemeBackground.tsx      # Latar kertas lecek dual-mode + overlay grid 36px
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx               # Varian tombol
│   │       ├── BrandLogo.tsx            # Logo brand RV konsisten
│   │       ├── Modal.tsx                # Modal generik (dipakai detail proyek & lightbox sertifikat)
│   │       ├── SectionHeader.tsx        # Judul + subtitle section konsisten
│   │       ├── SocialBrandIcon.tsx      # Ikon SVG full-color resmi (TikTok, IG, GitHub, WhatsApp)
│   │       ├── ToastNotification.tsx    # Toast sukses/gagal global
│   │       ├── ScrollProgressBar.tsx    # Progress bar baca di atas layar (Batch 1)
│   │       ├── NetworkCanvas.tsx        # Canvas partikel jaringan interaktif (Batch 1)
│   │       ├── ScrambleText.tsx         # Efek teks teracak-dekode (Batch 1)
│   │       ├── AnimatedCounter.tsx      # Angka beranimasi naik (Batch 1)
│   │       ├── CommandTerminalModal.tsx # Terminal NOC interaktif (FR-22)
│   │       └── KonamiToast.tsx          # Toast easter egg Konami (Batch 4)
│   │
│   ├── context/
│   │   └── LanguageContext.tsx          # Provider i18n ID/EN + hook useLanguage (FR-21)
│   │
│   ├── features/
│   │   ├── hero/
│   │   │   ├── HeroSection.tsx          # Orkestrator: parallax, magnetic CTA, layout 2 kolom
│   │   │   ├── HeroHeadline.tsx         # Word-reveal heading + observer + bio + typewriter
│   │   │   ├── HeroActions.tsx          # CTA buttons + social links (SocialBrandIcon)
│   │   │   ├── HeroPortrait.tsx         # Cutout bergerigi + torn-paper ribbon + floating cards
│   │   │   ├── HeroSummaryCards.tsx     # Kartu ringkasan mobile-only (stacked)
│   │   │   ├── NetworkCanvas.tsx        # Canvas partikel jaringan interaktif (Batch 1)
│   │   │   └── RoleTypewriter.tsx       # Subtitle role ketik-hapus
│   │   │
│   │   ├── about/
│   │   │   └── AboutSection.tsx         # Potret grayscale→warna + kartu bio + status tersedia
│   │   │
│   │   ├── experience/
│   │   │   └── ExperienceSection.tsx    # Sticky stacking cards (Batch 3)
│   │   │
│   │   ├── techstack/
│   │   │   ├── TechStackSection.tsx     # Grid tilt + spotlight (Batch 2)
│   │   │   └── TechMarquee.tsx          # Marquee dua arah infinite (Batch 4)
│   │   │
│   │   ├── portfolio/
│   │   │   ├── ProjectsSection.tsx      # Filter kategori + search + grid responsif
│   │   │   ├── ProjectCard.tsx          # Kartu proyek (featured = gradient border animasi)
│   │   │   └── ProjectDetailModal.tsx   # Modal detail proyek
│   │   │
│   │   ├── certificates/
│   │   │   └── CertificatesSection.tsx  # Grid sertifikat + lightbox Modal
│   │   │
│   │   ├── services/
│   │   │   └── ServicesSection.tsx      # Kartu jasa layanan
│   │   │
│   │   ├── contact/
│   │   │   ├── ContactSection.tsx       # Layout 2 kolom (Hubungi + Komentar)
│   │   │   ├── ContactForm.tsx          # Form Hubungi (Nama, Email, Pesan + Honeypot)
│   │   │   ├── CommentSection.tsx       # Container komentar + counter dinamis
│   │   │   ├── CommentForm.tsx          # Form komentar + upload foto profil (max 5MB + preview)
│   │   │   ├── CommentList.tsx          # Daftar komentar scrollable + pagination
│   │   │   └── CommentItem.tsx          # Kartu 1 item komentar (avatar/inisial, nama, waktu, teks)
│   │   │
│   │   └── admin/                        # HANYA /admin — privat, lazy-loaded
│   │       ├── AdminPage.tsx            # Shell dashboard + tab router + auth gate
│   │       ├── AdminLoginCard.tsx       # Form login Supabase Auth (owner-only)
│   │       ├── AdminDashboardTab.tsx    # Analitik kunjungan + top referrers + ekspor CSV
│   │       ├── AdminMediaTab.tsx        # Kelola foto hero/about & galeri (portfolio-media)
│   │       ├── AdminProjectsTab.tsx     # CRUD proyek + CMS profile/CV
│   │       ├── AdminExperienceSkillsTab.tsx # CRUD pengalaman & keahlian (state + handler, grid 2 kolom)
│   │       ├── AdminExperiencePanel.tsx    # Panel form+list Work Experience (verbatim dari tab)
│   │       ├── AdminSkillsPanel.tsx        # Panel form+list Tech Stack/Skills (verbatim dari tab)
│   │       ├── AdminCertificatesTab.tsx # CRUD sertifikat
│   │       └── AdminInboxTab.tsx        # Inbox pesan + moderasi komentar + badge unread
│   │
│   ├── data/                            # Data statis FALLBACK bila Supabase kosong/gagal
│   │   ├── profileData.ts               # Nama, bio, pendidikan, pengalaman, link sosial media
│   │   ├── projectsData.ts              # Data daftar proyek
│   │   ├── certificatesData.ts          # Data daftar sertifikat
│   │   ├── techStackData.ts             # Data daftar tech stack
│   │   └── enTranslations.ts            # Kamus terjemahan EN (pasangan LanguageContext)
│   │
│   ├── hooks/
│   │   ├── useActiveSection.ts          # IntersectionObserver untuk highlight menu navbar
│   │   ├── useComments.ts               # Fetch, pagination, dan submit komentar
│   │   ├── useContactForm.ts            # State management & submit form kontak
│   │   ├── usePortfolioContent.ts       # Ambil konten CMS dari Supabase + fallback statis
│   │   ├── useCardTilt.ts               # Efek tilt 3D + spotlight mengikuti kursor (Batch 2)
│   │   ├── useMagnetic.ts               # Efek magnet pada CTA (Batch 4)
│   │   └── useKonamiMode.ts             # Deteksi kode Konami ↑↑↓↓←→←→BA (Batch 4)
│   │
│   ├── services/
│   │   ├── supabaseClient.ts            # Inisialisasi client Supabase dari env variables
│   │   ├── adminService.ts              # Auth admin (owner-only lock) & unread badge
│   │   ├── adminContentService.ts       # CRUD CMS: projects, certificates, settings, media, inbox
│   │   ├── commentService.ts            # CRUD komentar & upload foto ke Supabase Storage
│   │   ├── contactService.ts            # Simpan pesan kontak + trigger notifikasi Telegram
│   │   └── visitService.ts              # Catat kunjungan ke tabel site_visits (FR-20)
│   │
│   ├── types/
│   │   ├── admin.types.ts               # Interface admin, CMS, site_settings, site_visits
│   │   ├── comment.types.ts             # Interface Comment, CreateCommentPayload
│   │   ├── contact.types.ts             # Interface ContactMessagePayload
│   │   └── portfolio.types.ts           # Interface Project, Certificate, TechItem, Profile
│   │
│   ├── utils/
│   │   ├── formatRelativeTime.ts        # Format tanggal ke "2 jam lalu" / tanggal Indonesia
│   │   ├── imageValidation.ts           # Validasi tipe file, batas 5MB, & helper preview URL
│   │   └── cn.ts                        # Helper penggabungan class Tailwind
│   │
│   └── styles/
│       └── globals.css                  # Tailwind directives, CSS variables, glass-panel/glass-shard,
│                                        # scrollbar, keyframes (floating, marquee, grain, reveal, konami)
│
├── supabase/
│   └── admin_schema.sql                 # Schema + RLS: site_settings, portfolio_projects,
│                                        # portfolio_certificates, portfolio-media storage,
│                                        # site_visits, comments, contact_messages
│
├── .env.example                         # Template environment variables (TANPA nilai rahasia)
├── .gitignore                           # Mengabaikan node_modules, dist, .env
├── PRD.md                               # Product Requirements Document (v2.0.0)
├── DESIGN.md                            # Design System
├── ARCHITECTURE.md                      # Dokumen ini (v2.0.0)
├── RULES.md                             # Aturan coding & wajib commit ke GitHub
├── AGENTS.md                            # Handoff konteks untuk AI coding agent
├── vercel.json                          # SPA rewrite (/ → index.html, /admin tetap SPA)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Skema Database & Storage (Supabase)

> **Sumber kebenaran tunggal:** `supabase/admin_schema.sql` — file ini harus selalu dijalankan di **Supabase Dashboard → SQL Editor** setiap ada perubahan schema.

### 3.1. Tabel Publik
```sql
-- Komentar buku tamu
CREATE TABLE public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(50) NOT NULL CHECK (char_length(trim(author_name)) >= 1),
  content VARCHAR(500) NOT NULL CHECK (char_length(trim(content)) >= 1),
  avatar_url TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_comments_created_at ON public.comments (created_at DESC);

-- Pesan kontak (publik hanya boleh INSERT; kolom is_read ditambahkan via admin_schema.sql)
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name VARCHAR(80) NOT NULL CHECK (char_length(trim(sender_name)) >= 2),
  sender_email VARCHAR(120) NOT NULL,
  message VARCHAR(1000) NOT NULL CHECK (char_length(trim(message)) >= 10),
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Pengalaman & keahlian dikelola admin (CRUD via Admin Projects Tab)
CREATE TABLE public.portfolio_experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL,
  place TEXT NOT NULL,
  description TEXT NULL,
  period TEXT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.portfolio_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 3.2. Tabel CMS & Admin (di `admin_schema.sql`)
```sql-- Pengaturan situs (profil, CV URL, teks hero/about — key-value)
CREATE TABLE public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Proyek portofolio
CREATE TABLE public.portfolio_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Lainnya',
  tags TEXT[] NOT NULL DEFAULT '{}',
  image_url TEXT NULL,
  live_url TEXT NULL,
  repo_url TEXT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Sertifikat
CREATE TABLE public.portfolio_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  image_url TEXT NULL,
  credential_url TEXT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Pelacak kunjungan
CREATE TABLE public.site_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  path TEXT NOT NULL,
  referrer TEXT NULL,
  utm_source TEXT NULL,
  utm_medium TEXT NULL,
  utm_campaign TEXT NULL,
  user_agent TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 3.3. Row Level Security (RLS)
```sql
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;

-- Comments: semua orang boleh baca & tambah; edit/hapus hanya owner
CREATE POLICY "Public can read comments" ON public.comments FOR SELECT USING (true);
CREATE POLICY "Public can insert comments" ON public.comments FOR INSERT WITH CHECK (true);

-- Contact Messages: publik HANYA insert, tidak bisa baca pesan orang lain
CREATE POLICY "Public can insert contact messages"
  ON public.contact_messages FOR INSERT WITH CHECK (true);

-- Semua tabel CMS & site_visits: hanya owner (email terkunci di RLS)
-- Contoh pola (email pemilik = diantitorafa24@gmail.com):
CREATE POLICY "Owner full access" ON public.portfolio_projects
  FOR ALL USING (auth.jwt()->>'email' = 'diantitorafa24@gmail.com');
-- (pola sama untuk site_settings, portfolio_certificates, site_visits,
--  serta DELETE comments / SELECT contact_messages)
```

### 3.4. Supabase Storage
| Bucket | Public Read | Limit | MIME | Keterangan |
|---|---|---|---|---|
| `comment-avatars` | ✅ | 5 MB | `image/jpeg, image/png, image/webp` | Avatar komentar; nama file `${crypto.randomUUID()}.${ext}` |
| `portfolio-media` | ✅ | — | gambar | Foto hero/about & galeri, dikelola dari Admin Media Tab |

---

## 4. Kontrak Service Layer

### `commentService.ts`
- `fetchComments({ page, pageSize }): Promise<{ comments: Comment[]; totalCount: number; hasMore: boolean }>`
- `uploadCommentAvatar(file: File): Promise<string>` — memvalidasi tipe & ukuran (≤ 5 MB) sebelum upload ke bucket `comment-avatars`.
- `createComment(payload: CreateCommentPayload): Promise<Comment>` — upload avatar (jika ada), lalu insert row ke tabel `comments`.
- `deleteComment(id)` *(admin)* — moderasi dari dashboard.

### `contactService.ts`
- `submitContactMessage(payload: ContactMessagePayload): Promise<void>` — cek honeypot, validasi payload, insert ke `contact_messages`, lalu memicu **notifikasi Telegram** ke pemilik (webhook).

### `adminService.ts`
- `signIn(email, password)` / `signOut()` — Supabase Auth, dengan *guard* email pemilik di frontend.

### `adminContentService.ts`
- CRUD `portfolio_projects`, `portfolio_certificates`, `portfolio_experiences`, `portfolio_skills`.
- CRUD `site_settings` (profil, teks hero/about, CV URL) & upload media ke bucket `portfolio-media`.
- `fetchAdminDashboard()` — agregasi kunjungan, pesan, komentar, proyek, sertifikat dalam satu query paralel.
- `fetchInbox()`, `markMessageAsRead()`, `deleteComment()` — untuk inbox, badge unread & moderasi.

### `visitService.ts`
- `recordVisit({ path, referrer, utm }): Promise<void>` — insert ke `site_visits` (fire-and-forget, tanpa blokir render).

### Pola Data Publik
Komponen publik **tidak pernah memanggil `supabase.from()` langsung** (aturan RULES.md §4). Alurnya:

```text
Komponen (features/) → Custom Hook (hooks/) → Service (services/) → Supabase
                                                        ↓ fallback
                                                 Data statis (data/)
```

`usePortfolioContent.ts` mengambil konten CMS dan otomatis *fall back* ke data statis di `src/data/` bila tabel kosong atau query gagal — sehingga situs tetap tampil penuh meski Supabase down.
