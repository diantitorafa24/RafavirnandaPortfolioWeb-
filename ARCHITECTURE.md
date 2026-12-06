# Technical Architecture & Folder Structure (ARCHITECTURE.md)

Dokumen ini merancang arsitektur teknis untuk website personal portfolio agar **rapi, modular, mudah di-maintain, dan memiliki penamaan file yang jelas**.

---

## 1. Tech Stack

| Layer | Teknologi | Alasan Pemilihan |
|---|---|---|
| **Framework** | React 18+ & TypeScript | Type-safety penuh, ekosistem komponen matang, mudah di-refactor. |
| **Build Tool** | Vite | Build super cepat, HMR instan, bundle output optimal. |
| **Styling** | Tailwind CSS + CSS Variables | Konsistensi token desain (`DESIGN.md`), tidak ada file CSS yang berantakan. |
| **3D & Physics** | `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `three` | Render 3D Lanyard ID Card dengan simulasi fisika tali & ayunan yang realistis. |
| **Animation** | `framer-motion` | Transisi tab, scroll reveal, dan hover portrait yang halus + mendukung `prefers-reduced-motion`. |
| **Icons** | `lucide-react` | Ikon UI konsisten, ringan (*tree-shakeable*). |
| **Backend & DB** | Supabase (PostgreSQL + Storage + Edge Functions) | Menyimpan komentar, pesan kontak, dan file foto profil secara aman tanpa perlu mengelola server manual. |
| **Email Notif** | Resend (via Supabase Edge Function) | Mengirim notifikasi email ke pemilik web setiap ada pesan baru dari form *Hubungi*. |
| **Hosting** | Vercel | Integrasi langsung dengan GitHub (`https://github.com/diantitorafa24`), SSL otomatis, CDN global. |

---

## 2. Struktur Folder & Penamaan File (Clean & Self-Documenting)

Prinsip penamaan:
- **Komponen React:** `PascalCase.tsx` dengan nama yang mendeskripsikan peran spesifiknya (contoh: `LanyardCard3D.tsx`, bukan `Card.tsx` atau `Comp1.tsx`).
- **Hooks:** `camelCase.ts` diawali `use` (contoh: `useComments.ts`, `useActiveSection.ts`).
- **Services / API:** `camelCase.ts` diakhiri `Service` (contoh: `commentService.ts`, `contactService.ts`).
- **Types:** `camelCase.ts` diakhiri `.types.ts` (contoh: `comment.types.ts`, `portfolio.types.ts`).
- **Static Data:** `camelCase.ts` diakhiri `Data.ts` (contoh: `projectsData.ts`, `techStackData.ts`).

```text
personal-portfolio/
├── public/
│   ├── audio/
│   │   └── ambient-space.mp3          # Musik latar opsional
│   ├── images/
│   │   ├── avatar-primary.png         # Foto cutout PNG transparan untuk 3D Lanyard
│   │   ├── avatar-about-default.jpg   # Foto utama bagian About Me
│   │   ├── avatar-about-hover.jpg     # Foto alternatif saat hover di About Me
│   │   ├── projects/                  # Thumbnail proyek
│   │   ├── certificates/              # Gambar sertifikat
│   │   └── achievements/              # Gambar penghargaan
│   └── models/                        # Asset 3D (.glb) jika memakai mesh kustom untuk klip/lanyard
│
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Root layout & provider wrapper
│   │   └── main.tsx                   # Entry point React
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── FloatingNavbar.tsx     # Navbar pill glass + audio toggle
│   │   │   ├── CosmicBackground.tsx   # Latar bintang & ambient glow
│   │   │   └── Footer.tsx             # Footer 3 kolom + tombol Back to Top
│   │   │
│   │   ├── three/
│   │   │   ├── LanyardCanvas.tsx      # Wrapper Canvas Three.js + Physics world + responsive camera
│   │   │   ├── LanyardCard3D.tsx      # Mesh kartu ID 3D, tali rope physics, dan interaksi drag
│   │   │   └── lanyardTexture.ts      # Generator/konfigurasi tekstur kartu ID editorial
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx             # Reusable button variants (primary glow, outline, ghost)
│   │       ├── SectionHeader.tsx      # Judul section seragam dengan scroll-margin-top
│   │       ├── ToastNotification.tsx  # Feedback sukses/error untuk form
│   │       └── Modal.tsx              # Modal aksesibel untuk detail proyek & preview sertifikat
│   │
│   ├── features/
│   │   ├── hero/
│   │   │   ├── HeroSection.tsx        # Layout 2 kolom Hero + Role typer + CTA + LanyardCanvas
│   │   │   └── RoleTypewriter.tsx     # Animasi pergantian teks role
│   │   │
│   │   ├── about/
│   │   │   ├── AboutSection.tsx       # Profil 3 kolom + interactive hover portrait
│   │   │   ├── TimelineSection.tsx    # Education & Experience cards
│   │   │   ├── StatsRow.tsx           # Statistik otomatis (Projects, Certificates, Awards)
│   │   │   └── MusicSection.tsx       # Spotify embed card (lazy-loaded)
│   │   │
│   │   ├── portfolio/
│   │   │   ├── PortfolioSection.tsx   # Tab controller (Projects, Certificates, Achievements, Tech Stack)
│   │   │   ├── ProjectCard.tsx        # Kartu proyek individual
│   │   │   ├── ProjectDetailModal.tsx # Modal detail proyek
│   │   │   ├── CertificateGrid.tsx    # Grid sertifikat dengan image fallback
│   │   │   ├── AchievementGrid.tsx    # Grid penghargaan dengan image fallback
│   │   │   └── TechStackGrid.tsx      # Grid ikon teknologi
│   │   │
│   │   └── contact/
│   │       ├── ContactSection.tsx     # Layout 2 kolom (Hubungi + Komentar)
│   │       ├── ContactForm.tsx        # Form Hubungi (Nama, Email, Pesan + Honeypot)
│   │       ├── FindMeCardList.tsx     # Kartu tautan sosial media
│   │       ├── CommentSection.tsx     # Container komentar + counter dinamis
│   │       ├── CommentForm.tsx        # Form komentar + upload foto profil (max 5MB + preview)
│   │       ├── CommentList.tsx        # Daftar komentar scrollable + tombol "Lihat komentar lainnya"
│   │       └── CommentItem.tsx        # Kartu 1 item komentar (avatar/inisial, nama, waktu, teks)
│   │
│   ├── data/
│   │   ├── profileData.ts             # Nama, bio, pendidikan, pengalaman, link sosial media
│   │   ├── projectsData.ts            # Data daftar proyek
│   │   ├── certificatesData.ts        # Data daftar sertifikat & penghargaan
│   │   └── techStackData.ts           # Data daftar tech stack
│   │
│   ├── hooks/
│   │   ├── useActiveSection.ts        # IntersectionObserver untuk highlight menu navbar
│   │   ├── useAmbientAudio.ts         # Kontrol play/mute audio latar
│   │   ├── useComments.ts             # Fetch, pagination, dan submit komentar
│   │   └── useContactForm.ts          # State management & submit form kontak
│   │
│   ├── services/
│   │   ├── supabaseClient.ts          # Inisialisasi client Supabase dari env variables
│   │   ├── commentService.ts          # CRUD komentar & upload foto ke Supabase Storage
│   │   └── contactService.ts          # Simpan pesan kontak & panggil Edge Function email
│   │
│   ├── types/
│   │   ├── comment.types.ts           # Interface Comment, CreateCommentPayload
│   │   ├── contact.types.ts           # Interface ContactMessagePayload
│   │   └── portfolio.types.ts         # Interface Project, Certificate, Achievement, TechItem
│   │
│   ├── utils/
│   │   ├── formatRelativeTime.ts      # Format tanggal ke "2 jam lalu" / tanggal Indonesia
│   │   ├── imageValidation.ts         # Validasi tipe file, batas 5MB, & helper preview URL
│   │   └── cn.ts                      # Helper penggabungan class Tailwind
│   │
│   └── styles/
│       └── globals.css                # Tailwind directives, CSS variables, custom scrollbar
│
├── .env.example                       # Template environment variables (TANPA nilai rahasia)
├── .gitignore                         # Mengabaikan node_modules, dist, .env
├── PRD.md                             # Product Requirements Document
├── DESIGN.md                          # Design System
├── ARCHITECTURE.md                    # Dokumen ini
├── RULES.md                           # Aturan coding & wajib commit ke GitHub
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Skema Database & Storage (Supabase)

### 3.1. Tabel `comments`
```sql
CREATE TABLE public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(50) NOT NULL CHECK (char_length(trim(author_name)) >= 1),
  content VARCHAR(500) NOT NULL CHECK (char_length(trim(content)) >= 1),
  avatar_url TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_comments_created_at ON public.comments (created_at DESC);
```

### 3.2. Tabel `contact_messages`
```sql
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name VARCHAR(80) NOT NULL CHECK (char_length(trim(sender_name)) >= 2),
  sender_email VARCHAR(120) NOT NULL,
  message VARCHAR(1000) NOT NULL CHECK (char_length(trim(message)) >= 10),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 3.3. Row Level Security (RLS) Policies
```sql
-- Aktifkan RLS
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Comments: Semua orang boleh membaca & menambah komentar, tidak boleh edit/hapus dari client
CREATE POLICY "Public can read comments"
  ON public.comments FOR SELECT
  USING (true);

CREATE POLICY "Public can insert comments"
  ON public.comments FOR INSERT
  WITH CHECK (true);

-- Contact Messages: Publik hanya boleh INSERT, tidak boleh SELECT/baca pesan orang lain!
CREATE POLICY "Public can insert contact messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);
```

### 3.4. Supabase Storage Bucket (`comment-avatars`)
- **Bucket Name:** `comment-avatars`
- **Public Read:** `true` (agar avatar tampil di daftar komentar).
- **File Size Limit:** `5242880` bytes (5 MB).
- **Allowed MIME Types:** `image/jpeg`, `image/png`, `image/webp`.
- **Upload Naming:** `${crypto.randomUUID()}.${extension}` (mencegah tabrakan nama file & path traversal).

---

## 4. Kontrak Service Layer

### `commentService.ts`
- `fetchComments({ page, pageSize }): Promise<{ comments: Comment[]; totalCount: number; hasMore: boolean }>`
- `uploadCommentAvatar(file: File): Promise<string>` — memvalidasi tipe & ukuran (≤ 5 MB) sebelum upload ke bucket `comment-avatars`.
- `createComment(payload: CreateCommentPayload): Promise<Comment>` — upload avatar (jika ada), lalu insert row ke tabel `comments`.

### `contactService.ts`
- `submitContactMessage(payload: ContactMessagePayload): Promise<void>` — cek honeypot, validasi payload, insert ke `contact_messages`, lalu memanggil Supabase Edge Function `notify-contact` untuk mengirim notifikasi email ke pemilik.
