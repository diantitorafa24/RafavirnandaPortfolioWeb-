# Project Engineering Rules & GitHub Workflow (RULES.md)

Dokumen ini adalah aturan wajib yang harus dipatuhi selama pengembangan website personal portfolio ini—baik oleh developer maupun AI coding assistant.

---

## 1. Aturan Wajib Git & GitHub (`https://github.com/diantitorafa24`)

**ATURAN MUTLAK:** Setiap ada perubahan fitur, perbaikan bug, refactor, atau update dokumen yang sudah selesai dan terverifikasi, **wajib langsung di-commit dan di-push** ke repository GitHub milik `https://github.com/diantitorafa24`.

### 1.1. Setup Awal Repository
```bash
git init
git branch -M main
git remote add origin https://github.com/diantitorafa24/<nama-repo-portfolio>.git
```

### 1.2. Siklus Wajib Setiap Perubahan
1. **Pastikan tidak ada error:** Jalankan `npm run build` atau `npx tsc --noEmit` dan `npm run lint` sebelum commit.
2. **Periksa `git status` & `git diff`:** Pastikan tidak ada file sensitif (`.env`, API keys, file sementara) yang ikut masuk ke staging.
3. **Commit dengan pesan yang jelas (Conventional Commits):**
   - `feat:` untuk penambahan fitur baru (contoh: `feat(contact): add comment avatar upload with 5MB validation`)
   - `fix:` untuk perbaikan bug (contoh: `fix(navbar): add scroll-margin-top to prevent section overlap`)
   - `style:` untuk penyesuaian UI/CSS tanpa mengubah logika
   - `refactor:` untuk merapikan struktur kode tanpa mengubah perilaku
   - `docs:` untuk perubahan dokumentasi (`PRD.md`, `DESIGN.md`, `README.md`)
   - `chore:` untuk konfigurasi build, dependency, atau tooling
4. **Push ke GitHub:**
   ```bash
   git add <file-yang-relevan>
   git commit -m "feat(scope): deskripsi singkat perubahan"
   git push origin main
   ```

### 1.3. Larangan Keras Git
- **DILARANG** melakukan commit file `.env` atau kredensial rahasia apa pun. Gunakan `.env.example` sebagai template.
- **DILARANG** menumpuk puluhan perubahan berbeda dalam satu commit raksasa seperti `"update"` atau `"fix all"`. Satu commit = satu lingkup perubahan yang jelas.

---

## 2. Aturan Anti-AI-Slop (Kualitas Visual & Konten)

Website harus terasa dibuat oleh engineer manusia yang teliti, **bukan** hasil generate template AI generik:

1. **Copywriting Natural:**
   - Dilarang memakai kalimat klise AI (misal: *"Passionate developer crafting seamless digital experiences in the ever-evolving tech landscape"*).
   - Gunakan bahasa Indonesia yang santai namun profesional (atau Inggris yang lugas dan spesifik sesuai data asli pemilik).
2. **Desain Terkontrol (No Visual Noise):**
   - Jangan menumpuk efek *glow*, *blur*, dan animasi *bounce* di setiap elemen.
   - Pastikan kontras teks selalu tajam dan mudah dibaca di mobile maupun desktop.
3. **State Nyata, Bukan Dummy:**
   - Setiap komponen yang memuat data (Comments, Certificates, Projects) wajib menangani 3 state secara nyata: `loading`, `empty`, dan `error` (dengan tombol coba lagi).
   - Dilarang membiarkan *skeleton placeholder* menggantung tanpa batas waktu jika gambar/data gagal dimuat.
4. **Responsivitas Tanpa Cacat:**
   - 3D Lanyard ID Card harus diuji di layar sempit (`375px` & `768px`) agar tidak terpotong.
   - Navigasi anchor (`#about`, `#portfolio`, `#contact`) tidak boleh menutupi judul section di bawah floating navbar.

---

## 3. Aturan Kebersihan Kode & Penamaan File

1. **Penamaan File yang Eksplisit & Mudah Dipahami:**
   - Nama file harus langsung menjelaskan isinya:
     - ✅ Benar: `CommentForm.tsx`, `LanyardCard3D.tsx`, `imageValidation.ts`, `commentService.ts`
     - ❌ Salah: `Form2.tsx`, `Card3D.tsx`, `helpers.ts`, `api.ts`, `index2.tsx`
2. **Batas Ukuran Komponen & Fungsi:**
   - Satu komponen React idealnya **maksimal ~150–200 baris**. Jika lebih panjang, pecah menjadi sub-komponen atau pindahkan logika state ke custom hook (`hooks/use...ts`).
   - **Pengecualian:** form CRUD admin yang koheren & *single-responsibility* (`AdminMediaTab`, `AdminDashboardTab`, `AdminProjectsTab`, `AdminInboxTab`, `AdminCertificatesTab`) boleh melewati 200 baris (hingga ~360) selama tidak mencampur tanggung jawab. Jangan pecah paksa bila hasilnya props berlebihan antar parent-child.
   - Fungsi harus fokus pada satu tanggung jawab (*Single Responsibility*) dengan *early return* untuk menghindari `if/else` bersarang (*deep nesting*).
3. **TypeScript Ketat:**
   - Dilarang menggunakan `any` kecuali benar-benar terpaksa dan disertai komentar alasan.
   - Semua props komponen, payload API, dan return type service wajib memiliki `interface` atau `type` di folder `src/types/`.
4. **Pemisahan Layer (Separation of Concerns):**
   - Komponen UI (`src/features/...`, `src/components/...`) **tidak boleh** memanggil `supabase.from(...)` secara langsung. Semua query database/storage wajib lewat `src/services/...` dan dipanggil melalui custom hooks (`src/hooks/...`).
5. **Tidak Ada Dead Code:**
   - Hapus `console.log`, import yang tidak terpakai, variabel nganggur, dan kode yang di-comment sebelum melakukan commit.
6. **Wajib Hapus File & Aset Tak Terpakai (Zero Clutter):**
   - Setiap kali melakukan revisi desain, refactor, atau mengganti aset (gambar, komponen, CSS, utilitas), **wajib langsung menghapus** file kode, komponen, maupun aset lama di `src/` dan `public/` yang sudah tidak digunakan agar struktur folder tetap rapi, bersih, dan mudah di-maintain.
7. **Dokumentasi Singkat:**
   - Tambahkan JSDoc ringkas pada fungsi service, custom hook, dan utility. Komentar di dalam kode hanya untuk menjelaskan **"mengapa"** (*why*), bukan mengulang **"apa"** yang sudah jelas dari nama fungsi.
