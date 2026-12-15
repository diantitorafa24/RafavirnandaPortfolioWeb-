# Project Guide & Handoff for AI Coding Agents (OpenCode)

Dokumen ini berisi konteks lengkap proyek **Rafavirnanda Portfolio Website** agar AI agent (termasuk OpenCode / GLM) dapat langsung memahami arsitektur, desain, alur kerja, dan aturan proyek ini dengan akurat.

---

## 1. Ringkasan Proyek
- **Pemilik:** Rafadiantito Yuga Virnanda (`Rafavirnanda`) — Web Developer & Network Operations Center (NOC) Engineer.
- **Live Domain:** `https://rafavirnanda.my.id` (auto-deploy di **Vercel** setiap `git push` ke branch `main`).
- **Repository:** `https://github.com/diantitorafa24/RafavirnandaPortfolioWeb-.git` (branch `main`).
- **Tujuan Saat Ini:** Memperbagus tampilan, animasi, responsivitas, dan pengalaman pengguna (UX) website portofolio tanpa merusak struktur modular atau koneksi Supabase yang sudah berjalan.

---

## 2. Tech Stack
- **Frontend:** React 18, TypeScript, Vite (`vite.config.ts`), Tailwind CSS (`tailwind.config.ts`), Framer Motion, Lucide React.
- **Backend / Database / Auth / Storage:** Supabase (`@supabase/supabase-js` di `src/services/supabaseClient.ts`).
- **Routing:** SPA ringan di `src/app/App.tsx` (mendukung `/` dan `/admin` dengan `vercel.json` rewrite).

---

## 3. Struktur Folder Utama
```text
src/
├── app/            # Entry point (main.tsx) & routing utama (App.tsx)
├── components/
│   ├── layout/     # Navbar.tsx, Footer.tsx, Preloader.tsx, ThemeBackground.tsx
│   └── ui/         # Button.tsx, Modal.tsx, SectionHeader.tsx, SocialBrandIcon.tsx, ToastNotification.tsx
├── data/           # Data statis fallback (profileData.ts, projectsData.ts, certificatesData.ts, techStackData.ts)
├── features/
│   ├── about/      # AboutSection.tsx
│   ├── admin/      # AdminPage.tsx (lazy-loaded), AdminDashboardTab.tsx, AdminMediaTab.tsx, AdminProjectsTab.tsx, AdminCertificatesTab.tsx, AdminInboxTab.tsx, AdminLoginCard.tsx
│   ├── certificates/ # CertificatesSection.tsx
│   ├── contact/    # ContactSection.tsx, ContactForm.tsx, CommentSection.tsx, CommentForm.tsx, CommentList.tsx, CommentItem.tsx
│   ├── experience/ # ExperienceSection.tsx
│   ├── hero/       # HeroSection.tsx, RoleTypewriter.tsx
│   ├── portfolio/  # ProjectsSection.tsx, ProjectCard.tsx, ProjectDetailModal.tsx
│   ├── services/   # ServicesSection.tsx
│   └── techstack/  # TechStackSection.tsx
├── hooks/          # useActiveSection.ts, useComments.ts, useContactForm.ts, usePortfolioContent.ts
├── services/       # supabaseClient.ts, adminService.ts, commentService.ts, contactService.ts, visitService.ts
├── styles/         # globals.css (theme variables, solid-blur glass-panel/glass-shard, scrollbar, animations)
├── types/          # admin.types.ts, comment.types.ts, contact.types.ts, portfolio.types.ts
└── utils/          # cn.ts, formatRelativeTime.ts, imageValidation.ts
supabase/
└── admin_schema.sql # Schema & RLS untuk site_settings, portfolio_projects, portfolio_certificates, site_visits, storage portfolio-media
```

---

## 4. Kondisi Desain & Fitur Saat Ini
- **Tema Dual Mode (Light & Dark):**
  - Background menggunakan foto **kertas lecek** asli (`public/images/bg-paper-mobile-*.jpg` dan `bg-paper-desktop-*.jpg`) yang diredupkan lembut agar teks tetap menjadi fokus utama, ditambah overlay jaring kotak-kotak (`36px × 36px`) di `ThemeBackground.tsx`.
  - Seluruh container/card menggunakan `.glass-panel` atau `.glass-shard` (`src/styles/globals.css`) dengan efek **solid blur** kontras tinggi dan `.hover-card-lift`.
- **Hero Section (`HeroSection.tsx`):**
  - Foto cutout bergerigi merah (`public/images/avatar-hero-sticker.png`) dengan animasi melayang lembut (`.floating`), pita *torn-paper* dengan teks berjalan (`RAFAVIRNANDA ◆ WEB DEVELOPER ◆ NOC ENGINEER`), serta floating stats/skills cards di sekitarnya.
- **Logo Sosial Media (`SocialBrandIcon.tsx`):**
  - Ikon SVG full-color resmi untuk TikTok, Instagram, GitHub, dan WhatsApp (dipakai bersama di Hero, Contact, dan Footer).
- **Private Admin Dashboard (`/admin`):**
  - Tersembunyi dari publik (tidak ada link di Footer, diblokir di `public/robots.txt`, dan memakai `noindex, nofollow`).
  - Login menggunakan Supabase Auth dan dikunci khusus hanya untuk email pemilik (`diantitorafa24@gmail.com`) baik di frontend (`adminService.ts`) maupun di RLS (`supabase/admin_schema.sql`).
  - Fitur: Dashboard + pelacak pengunjung (`site_visits`), kelola Foto Hero/About & Galeri (`portfolio-media`), tambah/hapus Projects & Certificates, serta moderasi Inbox & Komentar.

---

## 5. Aturan Kerja Wajib (Baca juga `RULES.md`)
1. **Wajib Verifikasi Sebelum Commit:** Selalu jalankan `npm run build` (`tsc -b && vite build`) dan `npm run lint` (`eslint .`) sampai exit code `0`.
2. **Wajib Commit & Push ke GitHub:** Setiap selesai 1 perubahan yang terverifikasi, langsung `git commit` (format Conventional Commits) dan `git push origin main`.
3. **Dilarang Keras Commit `.env`:** Jangan pernah menyentuh atau meng-commit kredensial rahasia.
4. **Zero Clutter (Wajib Hapus File Tak Terpakai):** Setiap kali mengganti komponen, kode, atau aset gambar di `src/` atau `public/`, **langsung hapus file lama yang sudah tidak terpakai**.
5. **Modularitas:** Jaga ukuran komponen tetap ringkas (< ~200 baris; pengecualian: form CRUD admin koheren — lihat RULES.md) dan pisahkan query Supabase ke `src/services/`.

---

## 6. Catatan Teknis Penting
- Jika fitur `/admin` atau pelacak pengunjung (`site_visits`) belum mencatat data di Supabase, pastikan isi terbaru `supabase/admin_schema.sql` sudah dijalankan di **Supabase Dashboard -> SQL Editor**.
- Untuk menguji perubahan secara lokal: `npm run dev`.
