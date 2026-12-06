# Design System & Visual Specification (DESIGN.md)

**Reference Inspiration:** `https://www.alfari.my.id/`  
**Target Aesthetic:** Dark Cosmic Editorial Tech — bersih, terukur, fokus pada kontras yang tajam dan elemen 3D interaktif, **tanpa efek AI-slop** (tidak ada gradasi pelangi berlebihan, tidak ada neon blur yang mengaburkan teks, tidak ada kartu generik tanpa hierarki).

---

## 1. Filosofi Desain & Prinsip Anti-AI-Slop

1. **Disciplined Glow (Pencahayaan Terukur):**
   - Gunakan *ambient radial glow* hanya sebagai aksen latar belakang yang sangat halus (`opacity: 0.12 - 0.18`), bukan sebagai border menyala di setiap kotak.
2. **Sharp Hierarchy (Hierarki Tegas):**
   - Bedakan dengan jelas antara judul utama, subjudul, body text, dan metadata menggunakan ukuran, ketebalan (*font-weight*), serta opacity warna teks.
3. **Editorial Contrast pada Kartu Lanyard:**
   - Mengadopsi gaya kartu ID pada referensi: kartu fisik memiliki latar belakang *warm off-white / cream* (`#F4EFE6`) dengan tipografi gelap tegas (`#111827`) dan footer gelap (`#0B1220`), sehingga menonjol kontras di atas latar belakang web yang gelap.
4. **Intentional Motion:**
   - Animasi hanya digunakan untuk memberi umpan balik interaksi (ayunan lanyard 3D, hover foto, transisi tab, scroll reveal yang ringan). Tidak ada animasi memantul berlebihan.

---

## 2. Palet Warna (Color Tokens)

```css
:root {
  /* Backgrounds */
  --bg-primary: #030712;        /* Deep space navy-black */
  --bg-secondary: #070D1F;      /* Subtle section elevation */
  --bg-surface: rgba(15, 23, 42, 0.65);     /* Glass card base */
  --bg-surface-hover: rgba(30, 41, 59, 0.75);

  /* Borders */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-focus: rgba(59, 130, 246, 0.55);

  /* Accents (Electric Blue) */
  --accent-primary: #3B82F6;    /* Main CTA & active states */
  --accent-bright: #60A5FA;     /* Text highlights & icons */
  --accent-glow: rgba(59, 130, 246, 0.35);

  /* Typography */
  --text-primary: #F8FAFC;      /* Headings & primary copy */
  --text-secondary: #94A3B8;    /* Body paragraphs */
  --text-muted: #64748B;        /* Timestamps & captions */

  /* Semantic States */
  --status-success: #10B981;
  --status-error: #EF4444;
  --status-warning: #F59E0B;

  /* Physical Lanyard ID Card Palette (Editorial Cream & Ink) */
  --card-cream: #F3EDE2;
  --card-ink: #0F172A;
  --card-stripe: #1E293B;
}
```

---

## 3. Tipografi (Typography)

### Font Pairing
- **Display & Headings:** `Space Grotesk` (atau `Syne` untuk aksen khusus) — tegas, modern, berkarakter teknis.
- **Body & UI Controls:** `Plus Jakarta Sans` (atau `Inter`) — sangat nyaman dibaca pada ukuran kecil hingga sedang, mendukung karakter Indonesia dengan baik.
- **Lanyard ID Card Display:** `Bebas Neue` atau `Oswald` (untuk tulisan besar `DEVELOPER` & `PORTFOLIO`) + `JetBrains Mono` (untuk label teknis kecil).

### Type Scale
| Token | Ukuran (Desktop / Mobile) | Weight | Line Height | Penggunaan |
|---|---|---|---|---|
| `display-hero` | `3.5rem` / `2.25rem` | `700` | `1.1` | Judul Hero ("Welcome to My Portfolio") |
| `heading-section` | `2.5rem` / `1.875rem` | `700` | `1.2` | Judul Section (About Me, Portfolio, Contact) |
| `heading-card` | `1.25rem` / `1.125rem` | `600` | `1.3` | Judul kartu proyek, form Hubungi, Komentar |
| `body-base` | `1rem` / `0.95rem` | `400` | `1.65` | Paragraf deskripsi & isi komentar |
| `caption-meta` | `0.8125rem` | `500` | `1.4` | Timestamp komentar, badge tech stack |

---

## 4. Layout, Grid & Spacing

- **Container Max Width:** `1200px` (`max-w-6xl` / `max-w-7xl` dengan padding horizontal `24px` di desktop dan `16px` di mobile).
- **Section Vertical Rhythm:** Padding vertikal `96px`–`120px` antar section agar setiap bagian memiliki ruang bernapas yang lega.
- **Anchor Offset Fix:** Semua section target navigasi (`#home`, `#about`, `#portfolio`, `#contact`) wajib diberi `scroll-mt-24` (`96px`) agar tidak tertutup oleh *floating pill navbar*.
- **Border Radius:**
  - Floating Navbar: `9999px` (pill penuh)
  - Card Utama (Contact, Comments, Project): `20px` (`rounded-2xl`)
  - Input Fields & Inner Cards (Find Me, Comment Item): `12px` (`rounded-xl`)
  - Buttons: `10px` (`rounded-lg`) atau `9999px` untuk CTA pill

---

## 5. Spesifikasi Komponen Kunci

### 5.1. Floating Liquid-Glass Navbar
- **Struktur:** Container `fixed top-5 left-1/2 -translate-x-1/2 z-50`.
- **Styling:** `bg-slate-900/55 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]`.
- **Isi:** 4 link teks (`Home`, `About`, `Portfolio`, `Contact`) dengan indikator aktif berupa *subtle pill highlight* + 1 tombol ikon audio bulat terpisah sedikit di kanan.

### 5.2. Anatomi 3D Lanyard ID Card (Sesuai Gambar Referensi)
Desain tekstur kartu (`2:3` aspect ratio, misal `1024x1536px` texture canvas) terdiri dari layer berikut:
1. **Lanyard Strap (Tali):** Hitam matte dengan cetakan teks vertikal berulang (logo monogram + nama pemilik, misal `Diantito`).
2. **Metal Clasp & Ring:** Pengait besi warna silver/gunmetal yang menghubungkan tali dengan lubang slot atas kartu.
3. **Card Frame:** Sudut membulat (`rounded`), border gelap tipis di sekeliling kartu.
4. **Header Kartu:**
   - Kiri atas: Badge kotak gelap berisi label role (misal `JUNIOR` / `FULLSTACK`).
   - Kanan atas: Logo institusi/komunitas atau logo personal.
5. **Hero Typography Kartu:**
   - Teks raksasa `DEVELOPER` memenuhi lebar kartu di belakang objek foto.
   - Efek *depth/cutout*: Foto potret pemilik (PNG transparan) ditempatkan **di depan** sebagian huruf `DEVELOPER` sehingga terasa berdimensi.
6. **Aksen & Label Samping:**
   - Kotak foto/tekstur dekoratif di sisi kiri belakang subjek.
   - Teks vertikal di sisi kanan dalam kotak garis tipis (misal: `WEB ENGINEERING` atau bidang keahlian).
   - Tag nama dengan background kontras di bagian bawah dada subjek (misal: `NAMA LENGKAP`).
7. **Footer Kartu:**
   - Area gelap (`#0F172A`) di 18% bagian bawah kartu dengan tulisan bold `PORTFOLIO` di kiri dan motto singkat di kanan (misal: *"Clean code, clear mind"*).
8. **Responsive Viewport Rule:**
   - Pada layar `< 1024px`, canvas 3D dipusatkan dengan kamera yang mundur sedikit (`fov` / `z-position` adaptif) agar seluruh kartu & tali terlihat utuh dan **tidak terpotong** di tepi layar.

### 5.3. Halaman / Section Contact & Komentar (`#Contact`)
Layout 2 kolom sejajar (`grid-cols-1 lg:grid-cols-12 gap-8`):

#### A. Kolom Kiri (`lg:col-span-5`) — Kartu "Hubungi" & "Find Me"
- **Card Container:** `bg-[#0B1120]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8`.
- **Header:** Judul `Hubungi` + subjudul singkat 1 baris.
- **Form Fields:**
  - Label jelas di atas setiap input (`Nama`, `Email`, `Pesan`).
  - Input styling: `bg-slate-950/70 border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500`.
  - Tombol Submit: Full-width, warna `#3B82F6` dengan hover `#2563EB` dan *subtle glow* `shadow-[0_0_24px_rgba(59,130,246,0.35)]`.
- **Find Me Sub-section:**
  - Garis pemisah halus di bawah form.
  - Label `FIND ME`.
  - Grid/list kartu sosial media: setiap kartu punya ikon brand di kiri, nama platform + `@username` di tengah, dan ikon panah eksternal `↗` di kanan. Hover: border berubah ke biru halus dan background sedikit lebih terang.

#### B. Kolom Kanan (`lg:col-span-7`) — Kartu "Komentar (N)"
- **Card Container:** Gaya visual identik dengan kartu kiri agar simetris.
- **Header:** Ikon chat + `Komentar` + badge angka total komentar `(N)`.
- **Comment Form:**
  - Input `Nama` dan `Textarea Komentar` (dengan counter karakter `0/500`).
  - **Upload Foto Profil (Opsional):**
    - Kotak *dashed border* (`border-dashed border-white/15 hover:border-blue-400/50 rounded-xl p-4`) dengan ikon kamera/upload, teks *"Pilih Foto Profil (Opsional)"*, dan keterangan *"JPG, PNG, WEBP • Maks. 5 MB"*.
    - Saat foto dipilih: tampilkan thumbnail bulat `48x48px`, nama file, ukuran file, dan tombol `×` untuk menghapus.
  - Tombol `Kirim Komentar` dengan spinner saat proses upload/submit.
- **Comment List Area:**
  - Container dengan tinggi maksimal (misal `max-h-[460px] overflow-y-auto pr-2`) dan *custom thin scrollbar* gelap.
  - **Setiap Item Komentar:**
    - Avatar bulat `40x40px` di kiri (foto user atau inisial berwarna).
    - Nama pengirim (bold) + timestamp relatif di sebelah kanan/bawah nama.
    - Isi komentar dengan `whitespace-pre-wrap break-words`.
    - Pemisah antar komentar berupa padding/card subtle (`bg-slate-900/50 border border-white/5 rounded-xl p-4`).
  - **Load More Button:** Tombol sekunder *outline* `Lihat komentar lainnya` di bagian bawah daftar jika masih ada komentar yang belum dimuat.

---

## 6. Latar Belakang Cosmic (Background Atmosphere)
- Latar belakang utama `#030712` dengan:
  - 2–3 *soft radial gradient orbs* (biru tua `#1E3A8A` opacity rendah) di posisi strategis agar halaman tidak terasa datar.
  - Partikel bintang halus (*canvas* atau CSS ringan) dengan kepadatan rendah (tidak mengganggu keterbacaan teks) dan 1–2 efek meteor sesekali.
