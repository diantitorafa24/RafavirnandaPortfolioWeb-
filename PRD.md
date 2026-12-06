# Product Requirements Document (PRD) — Personal Portfolio Website

**Owner / Author:** Diantito (`https://github.com/diantitorafa24`)  
**Reference Inspiration:** `https://www.alfari.my.id/`  
**Document Version:** 1.0.0  
**Last Updated:** 2026-12-06  

---

## 1. Ringkasan Produk (Product Overview)

Website personal portfolio interaktif bertema **Dark Cosmic / Editorial Tech** yang menampilkan profil pribadi, karya/proyek, sertifikat, pencapaian, tech stack, serta halaman/bagian kontak yang terintegrasi dengan sistem **komentar pengunjung secara real-time** dan **3D Interactive Lanyard ID Card** pada bagian Hero.

### Tujuan Utama
1. Membangun identitas digital profesional yang berkesan dan berbeda dari template statis biasa.
2. Memamerkan proyek, keahlian teknis, riwayat pendidikan, dan pengalaman secara terstruktur.
3. Menyediakan kanal komunikasi langsung (Contact Form + Social Media Links) dan ruang interaksi publik (Visitor Comments dengan upload foto profil).
4. Menjamin kode sumber yang bersih, modular, mudah dipahami, bebas dari *AI slop*, serta terdokumentasi dengan baik di GitHub (`https://github.com/diantitorafa24`).

---

## 2. Target Pengguna (Target Audience)
- **Recruiter & HR:** Mencari informasi ringkas mengenai profil, tech stack, pengalaman, dan proyek nyata.
- **Klien / Kolaborator:** Ingin melihat kualitas UI/UX dan menghubungi pemilik web melalui form kontak atau media sosial.
- **Sesama Developer / Pengunjung Umum:** Mengeksplorasi elemen interaktif (3D Lanyard, musik, efek hover) dan meninggalkan komentar di buku tamu (*guestbook*).

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### 3.1. Global Navigation & Audio Control
- **FR-01 Floating Pill Navbar:**
  - Posisi *fixed* di bagian atas tengah layar dengan efek *translucent glass* (backdrop blur + subtle border).
  - Item navigasi: `Home`, `About`, `Portfolio`, `Contact`.
  - Mendukung *active section indicator* saat user melakukan scroll.
  - Anchor link wajib memiliki `scroll-margin-top` yang cukup agar judul section tidak tertutup oleh navbar saat diklik.
- **FR-02 Ambient Audio Toggle:**
  - Tombol bulat di sisi kanan navbar untuk *play/mute* musik latar (*ambient audio*).
  - Default dalam keadaan *muted* atau menunggu interaksi pertama user (mematuhi kebijakan autoplay browser).

### 3.2. Hero Section & 3D Interactive Lanyard ID Card (`#Home`)
- **FR-03 Hero Copy & CTA:**
  - Sisi kiri (Desktop): Judul utama dengan gradasi biru-ke-putih, *rotating/typing role subtitle* (misal: `Web Developer`, `3D Creative Developer`, `Frontend Engineer`), bio singkat yang natural (bukan kalimat klise AI), dua tombol CTA utama (**Lihat Projek →** dan **Hubungi Saya**), serta ikon sosial media (**FIND ME**: GitHub, Instagram, TikTok).
- **FR-04 Interactive 3D Lanyard ID Card (Prioritas Tinggi):**
  - Sisi kanan (Desktop) / Atas atau bawah yang proporsional (Mobile — **tidak boleh terpotong di sisi kanan seperti pada referensi**).
  - Tali lanyard (*strap*) menggantung dari atas viewport dengan branding nama & logo pemilik, terhubung ke klip/pengait metal 3D (*carabiner/hook*), dan kartu ID fisik 3D.
  - **Interaksi Fisika:** User dapat menarik (*drag*), melempar ringan, atau menggerakkan kursor di sekitar kartu sehingga kartu berayun (*swing*) dan berotasi secara realistis menggunakan simulasi fisika 3D.
  - **Desain Permukaan Kartu ID (Mengacu pada Referensi Visual):**
    - Label role di kiri atas (misal: `JUNIOR` / `DEVELOPER`).
    - Logo institusi/organisasi di kanan atas.
    - Teks besar *bold* (`DEVELOPER`) di belakang foto profil (*cutout portrait* sehingga subjek foto menumpuk di depan teks).
    - Tekstur/foto aksen di belakang subjek + teks vertikal di sisi kanan (misal bidang keahlian/jurusan).
    - Label nama di bagian bawah foto.
    - Footer kartu berwarna gelap dengan tulisan `PORTFOLIO` dan motto singkat.

### 3.3. About Me Section (`#About`)
- **FR-05 Profil & Interactive Portrait:**
  - Layout 3 kolom pada desktop: sapaan + CTA di kiri, foto potret di tengah, dan 2 paragraf bio + CTA di kanan.
  - **Interactive Hover Reveal:** Foto potret memiliki efek transisi halus saat di-hover (atau di-tap pada mobile) untuk menampilkan foto alternatif (misal gaya kasual vs formal/tematik).

### 3.4. Education, Experience & Statistics
- **FR-06 Timeline Cards:**
  - Dua kolom kartu: **Education** (institusi, jurusan, rentang tahun) dan **Experience** (peran, tempat, deskripsi singkat).
- **FR-07 Stats Row:**
  - Tiga kartu statistik ringkas yang dihitung otomatis dari data (jumlah Projects, Certificates, Awards) agar tidak perlu update manual.

### 3.5. Music / Daily Rotation Section
- **FR-08 Spotify Playlist Embed:**
  - Kartu split dengan teks ajakan di kiri (*"A little music. A lot of ideas."*) dan link menuju Spotify, serta *embedded Spotify player* di sisi kanan (lazy-loaded agar tidak memperlambat *initial page load*).

### 3.6. Portfolio Section (`#Portfolio`)
- **FR-09 Tab Navigation:**
  - 4 tab filter: `Projects`, `Certificates`, `Achievements`, `Tech Stack`.
- **FR-10 Projects Grid & Detail Modal:**
  - Grid 3 kolom (desktop), 2 kolom (tablet), 1 kolom (mobile).
  - Setiap kartu menampilkan thumbnail, judul, deskripsi singkat, tag teknologi, dan tombol **Details →**.
  - Mengklik **Details →** membuka modal/drawer detail proyek (deskripsi lengkap, fitur utama, tech stack, link Live Demo & GitHub Repo).
- **FR-11 Certificates & Achievements:**
  - Menampilkan gambar sertifikat/penghargaan dengan lightbox/preview saat diklik.
  - **Aturan Ketat:** Wajib memiliki *fallback* error state dan ukuran gambar teroptimasi sehingga tidak ada *skeleton loading* yang macet berkepanjangan.
- **FR-12 Tech Stack Grid:**
  - Grid ikon teknologi yang dikuasai dengan label nama dan kategori yang jelas.

### 3.7. Contact & Visitor Comments Section (`#Contact`) — **Prioritas Tinggi**
Bagian ini dibagi menjadi 2 kolom utama pada desktop (1 kolom bertumpuk pada mobile):

#### Kolom Kiri: Hubungi Saya & Find Me
- **FR-13 Contact Form (`Hubungi`):**
  - Input fields:
    1. `Nama` (wajib, min 2 karakter, max 80 karakter).
    2. `Email` (wajib, validasi format email).
    3. `Pesan` (wajib, min 10 karakter, max 1000 karakter).
  - Tombol **Kirim Pesan** dengan *loading state*, *disabled state* saat mengirim, dan notifikasi toast sukses/gagal yang jelas.
  - **Backend Delivery:** Pesan disimpan ke database (`contact_messages`) sekaligus memicu notifikasi (email via Resend/Edge Function atau webhook) ke pemilik web.
  - **Anti-Spam:** Honeypot field tersembunyi + *rate limiting* sederhana per sesi/IP.
- **FR-14 Find Me Social Cards:**
  - Daftar kartu sosial media yang dapat diklik (buka di tab baru `rel="noopener noreferrer"`), menampilkan ikon platform, nama platform, dan username/handle (contoh: GitHub `@diantitorafa24`, Instagram, TikTok/LinkedIn).

#### Kolom Kanan: Komentar Pengunjung (`Komentar (N)`)
- **FR-15 Comment Counter:**
  - Menampilkan total jumlah komentar secara dinamis di judul kartu, misal: `Komentar (261)`.
- **FR-16 Comment Submission Form:**
  - Input fields:
    1. `Nama` (wajib, max 50 karakter).
    2. `Komentar` (wajib, max 500 karakter, dengan penghitung karakter opsional).
    3. `Foto Profil (Opsional)`: Area upload/dropzone gambar dengan ketentuan:
       - Format yang diterima: `.jpg`, `.jpeg`, `.png`, `.webp`.
       - Ukuran maksimal: **5 MB** (validasi di client sebelum upload + kompresi ringan ke WebP/JPEG jika diperlukan).
       - Menampilkan preview foto yang dipilih dan tombol hapus sebelum submit.
       - Jika tidak mengunggah foto, sistem otomatis menampilkan avatar inisial huruf pertama nama dengan warna konsisten.
  - Tombol **Kirim Komentar** dengan status loading dan pembaruan daftar komentar secara instan (*optimistic UI* atau *re-fetch* langsung) tanpa reload halaman.
- **FR-17 Comment List & Pagination:**
  - Daftar komentar dalam area *scrollable* yang rapi, diurutkan dari yang terbaru (*newest first*).
  - Setiap item komentar menampilkan: Avatar (foto atau inisial), Nama pengirim, Timestamp relatif (misal `"2 jam lalu"` atau tanggal format rapi), dan Isi komentar (aman dari XSS — *plain text rendering*).
  - Tombol **Lihat komentar lainnya** di bagian bawah untuk memuat batch komentar berikutnya (*cursor/offset pagination*, misal 10 komentar per batch).

### 3.8. Footer
- **FR-18 Footer & Back to Top:**
  - 3 kolom: Brand summary, Navigasi anchor links, Ikon sosial media.
  - Copyright dinamis tahun berjalan + nama pemilik.
  - Tombol **Kembali ke Atas ↑** (*smooth scroll* ke `#Home`).

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Kategori | Target & Spesifikasi |
|---|---|
| **Performa** | Lighthouse Performance ≥ 90; *First Contentful Paint* < 1.5s; 3D Lanyard & Spotify embed di-load secara efisien agar tidak memblokir render awal. |
| **Responsivitas** | Mendukung penuh Mobile (`360px+`), Tablet (`768px+`), dan Desktop (`1280px+`) tanpa *horizontal overflow* atau elemen terpotong. |
| **Keamanan** | Sanitasi input komentar (anti-XSS), validasi MIME type & ukuran file upload (maks 5 MB), Row Level Security (RLS) aktif di Supabase, tidak ada API key rahasia di client bundle. |
| **Aksesibilitas** | Kontras teks memenuhi WCAG AA, semua tombol & form memiliki `aria-label` / `<label>` yang jelas, mendukung navigasi keyboard, dan menghormati `prefers-reduced-motion`. |
| **SEO** | Meta tags lengkap (Title, Description, Open Graph, Twitter Card), semantic HTML (`header`, `main`, `section`, `footer`), `sitemap.xml` dan `robots.txt`. |

---

## 5. Data Pribadi yang Perlu Diisi Sebelum Implementasi
Sebelum tahap coding dimulai, pemilik project (`diantitorafa24`) perlu menyiapkan aset & data berikut:
1. **Nama Lengkap & Panggilan** (untuk Hero, Navbar, Lanyard, Footer).
2. **Foto Profil Utama (Background Transparan / PNG)** untuk Lanyard ID Card 3D & foto untuk efek hover About Me.
3. **Riwayat Pendidikan & Pengalaman** (institusi, jurusan, peran, tahun).
4. **Daftar Proyek, Sertifikat, dan Penghargaan** beserta gambar thumbnail-nya.
5. **Handle Sosial Media** (GitHub: `diantitorafa24`, Instagram, TikTok, LinkedIn, Email tujuan).
6. **Link Playlist Spotify** & file audio ambient (opsional).
