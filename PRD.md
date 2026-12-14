# Product Requirements Document (PRD) — Personal Portfolio Website

**Owner / Author:** Diantito (`https://github.com/diantitorafa24`)
**Live Site:** `https://rafavirnanda.my.id`
**Document Version:** 2.0.0
**Last Updated:** 2026-12-15
**Changelog v2.0.0:** Sinkronisasi penuh dengan implementasi aktual. Tema *Dark Cosmic* diganti menjadi *Crumpled Paper / Editorial Craft*. FR-02 (ambient audio), FR-04 (3D Lanyard), dan FR-08 (Spotify embed) dihapus dari scope karena tidak pernah diimplementasi. FR-09 direvisi (section portfolio terpisah + filter kategori & search). Ditambahkan FR-19 s/d FR-25 (Admin CMS, Visitor Tracker, i18n, Command Terminal, Notification Bell, Easter Eggs, Telegram Notify).

---

## 1. Ringkasan Produk (Product Overview)

Website personal portfolio interaktif bertema **Crumpled Paper / Editorial Craft** (latar foto kertas lecek asli dengan overlay grid halus, panel *glass* solid-blur kontras tinggi, mode terang & gelap) yang menampilkan profil pribadi, pengalaman, karya/proyek, sertifikat, tech stack, jasa layanan, serta bagian kontak yang terintegrasi dengan sistem **komentar pengunjung real-time** dan **hero cutout bergerigi dengan pita torn-paper marquee**.

Website juga dilengkapi **Private Admin Dashboard** (`/admin`) berbasis Supabase Auth untuk mengelola seluruh konten (CMS) dan memantau analitik kunjungan, serta **internasionalisasi dwibahasa Indonesia/Inggris**.

### Tujuan Utama
1. Membangun identitas digital profesional yang berkesan dan berbeda dari template statis biasa.
2. Memamerkan proyek, keahlian teknis, riwayat pendidikan, dan pengalaman secara terstruktur.
3. Menyediakan kanal komunikasi langsung (Contact Form + Social Media Links) dan ruang interaksi publik (Visitor Comments dengan upload foto profil).
4. Memberi pemilik kendali penuh atas konten tanpa deploy ulang, melalui Admin Dashboard yang tersambung ke Supabase.
5. Menjamin kode sumber yang bersih, modular, mudah dipahami, bebas dari *AI slop*, serta terdokumentasi dengan baik di GitHub (`https://github.com/diantitorafa24`).

---

## 2. Target Pengguna (Target Audience)
- **Recruiter & HR:** Mencari informasi ringkas mengenai profil, tech stack, pengalaman, dan proyek nyata; dapat mengunduh CV langsung dari Hero.
- **Klien / Kolaborator:** Ingin melihat kualitas UI/UX, melihat daftar jasa layanan, dan menghubungi pemilik web melalui form kontak atau media sosial.
- **Sesama Developer / Pengunjung Umum:** Mengeksplorasi elemen interaktif (kartu tilt, magnetic CTA, terminal command, konami code) dan meninggalkan komentar di buku tamu (*guestbook*).

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### 3.1. Global Navigation
- **FR-01 Floating Pill Navbar:**
  - Posisi *fixed* di bagian atas tengah layar dengan efek *translucent glass* (backdrop blur + subtle border).
  - Item navigasi: `Home`, `About`, `Tech Stack`, `Experience`, `Projects`, `Certificates`, `Services`, `Contact` (lebih lengkap dari rancangan awal karena setiap section berdiri sendiri).
  - Mendukung *active section indicator* (`useActiveSection` via IntersectionObserver) saat user melakukan scroll.
  - Anchor link memiliki `scroll-margin-top` agar judul section tidak tertutup navbar.
  - Tombol terminal di navbar membuka **Command Terminal Modal** (lihat FR-23); tombol bendera mengganti bahasa ID/EN (lihat FR-21).
  - **Notification bell** dengan badge unread untuk inbox admin (lihat FR-24).

### 3.2. Hero Section (`#Home`)
- **FR-03 Hero Copy & CTA:**
  - Foto cutout bergerigi merah (`avatar-hero-sticker.png`) dengan animasi melayang lembut (`.floating`) + parallax mengikuti scroll (Batch 3).
  - Headline dengan efek **word-reveal** (kata demi kata, blur-fade, Batch 4) dan nama dengan gradasi teks.
  - *Typing role subtitle* (`RoleTypewriter`): misal `Web Developer`, `NOC Engineer`.
  - Bio singkat natural + dua CTA utama: **Jelajahi Karya →** (magnetic button, Batch 4) dan **Hubungi Saya**; tombol **Download CV** tampil hanya jika `cvUrl` tersedia dari CMS.
  - Ikon sosial media full-color resmi (**FIND ME**: GitHub, Instagram, TikTok, WhatsApp) via `SocialBrandIcon.tsx`.
  - Floating stats cards (jumlah proyek & keahlian) yang mengapit hero.
  - Pita *torn-paper* dengan teks berjalan `RAFAVIRNANDA ◆ WEB DEVELOPER ◆ NOC ENGINEER`.

### 3.3. About Me Section (`#About`)
- **FR-05 Profil & Portrait:**
  - Foto potret dalam frame glass dengan efek *grayscale → berwarna + zoom* saat hover (pengganti swap dua foto dari rancangan awal).
  - Dua kartu bio: **Who Am I** dan **My Approach**, plus kartu status ketersediaan.
  - Konten dapat diperbarui dari Admin CMS (profile/CV editor).

### 3.4. Experience Section (`#Experience`)
- **FR-06 Sticky Stacking Cards (Batch 3):**
  - Kartu pengalaman menumpuk dan "menempel" saat di-scroll (*sticky stacking*), efek kedalaman via scale & opacity berurutan.
  - Data dikelola lewat Admin CMS (experience manager).

### 3.5. Tech Stack Section (`#TechStack`)
- **FR-12 Tech Stack Grid:** grid ikon teknologi dengan label nama dan kategori jelas, efek **tilt 3D + spotlight** mengikuti kursor (`useCardTilt`, Batch 2).
- **FR-12b Infinite Tech Marquee (Batch 4):** dua baris chip tools berjalan berlawanan arah dengan *edge fade mask*, berhenti saat hover, statis di bawah `prefers-reduced-motion`.

### 3.6. Projects Section (`#Projects`)
- **FR-10 Projects Grid & Detail Modal:**
  - Filter kategori dinamis (dari data) + **search box** (pengganti pola 4-tab dari rancangan awal).
  - Grid responsif: 3 kolom (desktop), 2 (tablet), 1 (mobile).
  - Kartu menampilkan thumbnail, judul, deskripsi singkat, tag teknologi, dan tombol **Details →**.
  - Kartu *featured* memiliki **gradient border animasi** (Batch 2).
  - Modal detail proyek: deskripsi lengkap, fitur utama, tech stack, link Live Demo & GitHub Repo.
  - Sumber data: Supabase `portfolio_projects` dengan fallback statis `projectsData.ts`.

### 3.7. Certificates Section (`#Certificates`)
- **FR-11 Certificates & Lightbox:**
  - Gambar sertifikat dengan preview **lightbox/Modal** saat diklik.
  - *Fallback* error state dan gambar teroptimasi sehingga tidak ada *skeleton* macet.
  - Sumber data: Supabase `portfolio_certificates` dengan fallback statis `certificatesData.ts`.

### 3.8. Services Section (`#Services`)
- **FR-16b Services Cards:** daftar kartu jasa layanan (glass panel + hover lift) — section baru di luar rancangan v1.

### 3.9. Contact & Visitor Comments Section (`#Contact`) — **Prioritas Tinggi**
Dua kolom utama pada desktop (bertumpuk pada mobile):

#### Kolom Kiri: Hubungi Saya & Find Me
- **FR-13 Contact Form (`Hubungi`):**
  1. `Nama` (wajib, min 2, max 80 karakter).
  2. `Email` (wajib, validasi format).
  3. `Pesan` (wajib, min 10, max 1000 karakter).
  - Tombol **Kirim Pesan** dengan *loading/disabled state* dan toast sukses/gagal.
  - **Backend Delivery:** pesan disimpan ke `contact_messages` + **notifikasi Telegram** ke pemilik (pengganti email Resend dari rancangan v1; tetap masuk kategori webhook).
  - **Anti-Spam:** honeypot field tersembunyi + *rate limiting* sederhana per sesi.
- **FR-14 Find Me Social Cards:** kartu sosial media (buka tab baru `rel="noopener noreferrer"`) dengan ikon full-color resmi, nama platform, dan handle.

#### Kolom Kanan: Komentar Pengunjung (`Komentar (N)`)
- **FR-15 Comment Counter:** total komentar dinamis di judul kartu.
- **FR-16 Comment Submission Form:**
  1. `Nama` (wajib, max 50 karakter).
  2. `Komentar` (wajib, max 500 karakter, penghitung karakter).
  3. `Foto Profil (Opsional)`: upload gambar `.jpg/.jpeg/.png/.webp`, maks **5 MB** (validasi client via `imageValidation.ts` + preview + tombol hapus).
  - Tanpa foto → avatar inisial huruf pertama nama dengan warna konsisten.
  - Submit dengan *optimistic UI / re-fetch* instan tanpa reload.
- **FR-17 Comment List & Pagination:**
  - Daftar scrollable, urut terbaru (*newest first*), item: avatar/inisial, nama, timestamp relatif (`formatRelativeTime`), isi (plain text, aman XSS).
  - Tombol **Lihat komentar lainnya** (*offset pagination*).
  - Admin dapat memoderasi (hapus) komentar dari Admin Dashboard.

### 3.10. Footer
- **FR-18 Footer & Back to Top:** 3 kolom (brand summary, anchor links, ikon sosial), copyright dinamis tahun berjalan + nama pemilik, tombol **Kembali ke Atas ↑** (*smooth scroll* ke `#Home`). **Tanpa link ke `/admin`** (dashboard privat).

---

## 3.A. Fitur Sistem & Privat (Baru di v2)

### 3.11. Private Admin Dashboard (`/admin`)
- **FR-19 Admin CMS (prioritas tinggi):**
  - Tersembunyi dari publik: tidak ada link di Footer, diblokir di `public/robots.txt`, meta `noindex, nofollow`, lazy-loaded.
  - Login **Supabase Auth** dikunci khusus email pemilik (`diantitorafa24@gmail.com`) di frontend (`adminService.ts`) **dan** RLS (`supabase/admin_schema.sql`).
  - Tab **Dashboard:** analitik pengunjung (visitor tracker, top referrers, UTM breakdown, ekspor CSV).
  - Tab **Media:** kelola Foto Hero/About & galeri (`portfolio-media` storage bucket).
  - Tab **Projects & Certificates:** tambah/edit/hapus (dengan CMS profile & CV, experience & skills manager).
  - Tab **Inbox:** pesan kontak masuk + badge unread.
  - Tab **Moderasi:** kelola/hapus komentar.
  - **Edit Mode:** admin dapat mengedit konten langsung melihat pratinjau situs publik.

### 3.12. Visitor Tracker
- **FR-20 Site Visits:** setiap kunjungan publik tercatat ke tabel `site_visits` (`visitService.ts`) — path, referrer, UTM, user agent — untuk analitik dashboard admin.

### 3.13. Internasionalisasi (i18n)
- **FR-21 Dual Language ID/EN:** seluruh copy publik dwibahasa via `LanguageContext` + `enTranslations.ts`; toggle bendera di navbar; preferensi tersimpan (`localStorage`).

### 3.14. Command Terminal
- **FR-22 NOC Terminal Modal:** modal interaktif bergaya terminal (dibuka dari navbar) dengan perintah bantu (navigasi section, info, download CV, dsb).

### 3.15. Notification Bell
- **FR-24 Unread Badge:** indikator jumlah inbox belum dibaca di navbar (hanya bermakna bagi admin; status dibaca tersimpan di Supabase).

### 3.16. Easter Eggs & Micro-interactions
- **FR-23 Konami Code:** tekan `↑↑↓↓←→←→BA` di halaman publik → *party mode* hue-rotate pada panel kaca + toast notifikasi (toggle).
- **FR-25 Micro-interactions (Batch 1–4):** scroll progress bar, network canvas background, scramble text, animated counter, tilt/spotlight cards, grain overlay, hero parallax, magnetic CTA, word-reveal headline, tech marquee. Semua menghormati `prefers-reduced-motion`.

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Kategori | Target & Spesifikasi |
|---|---|
| **Performa** | Lighthouse Performance ≥ 90; *First Contentful Paint* < 1.5s; background images & modal di-load efisien agar tidak memblokir render awal; AdminPage *lazy-loaded*. |
| **Responsivitas** | Mendukung penuh Mobile (`360px+`), Tablet (`768px+`), dan Desktop (`1280px+`) tanpa *horizontal overflow* atau elemen terpotong. |
| **Keamanan** | Sanitasi input komentar (anti-XSS), validasi MIME type & ukuran file upload (maks 5 MB), Row Level Security (RLS) aktif di Supabase, admin terkunci owner-only (frontend + RLS), tidak ada API key rahasia di client bundle. |
| **Aksesibilitas** | Kontras teks memenuhi WCAG AA, semua tombol & form memiliki `aria-label` / `<label>` yang jelas, mendukung navigasi keyboard, dan menghormati `prefers-reduced-motion`. |
| **SEO** | Meta tags lengkap (Title, Description, Open Graph, Twitter Card), semantic HTML (`header`, `main`, `section`, `footer`), `robots.txt` (dengan `/admin` diblokir), SPA rewrite via `vercel.json`. |

---

## 5. Data & Aset yang Digunakan Implementasi
1. **Nama Lengkap & Panggilan** (Hero, Navbar, Footer — dapat diedit via CMS).
2. **Aset latar:** `public/images/bg-paper-mobile-{light,dark}.jpg` & `bg-paper-desktop-{light,dark}.jpg` (kertas lecek, diredupkan) + overlay grid `36px × 36px` di `ThemeBackground.tsx`.
3. **Aset hero:** `avatar-hero-sticker.png` (cutout bergerigi merah) & `avatar-about-default.jpg`.
4. **Riwayat Pendidikan & Pengalaman** (institusi, jurusan, peran, tahun — via CMS).
5. **Daftar Proyek & Sertifikat** (Supabase + fallback statis di `src/data/`).
6. **Handle Sosial Media** (GitHub: `diantitorafa24`, Instagram, TikTok, WhatsApp, Email).
7. **CV file URL** (dapat diunggah/diperbarui dari Admin CMS).
