import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import type { CertificateItem } from '@/data/certificatesData';
import {
  createDynamicCertificate,
  deleteDynamicCertificate,
  fetchDynamicCertificates,
  uploadPortfolioMedia,
} from '@/services/adminService';

interface AdminCertificatesTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export function AdminCertificatesTab({ onNotify }: AdminCertificatesTabProps) {
  const [items, setItems] = useState<CertificateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('ID-Networkers (IDN.ID)');
  const [issueDate, setIssueDate] = useState('Desember 2026');
  const [certificateNumber, setCertificateNumber] = useState('');
  const [verifyUrl, setVerifyUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');

  const loadCertificates = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await fetchDynamicCertificates());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCertificates();
  }, [loadCertificates]);

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPortfolioMedia(file, 'certificates');
      setImageUrl(url);
      onNotify('success', 'Foto sertifikat berhasil diunggah.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal upload foto sertifikat.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      onNotify('error', 'Upload atau isi URL gambar sertifikat terlebih dahulu.');
      return;
    }

    setSubmitting(true);
    try {
      await createDynamicCertificate({
        title: title.trim(),
        issuer: issuer.trim(),
        issueDate: issueDate.trim(),
        certificateNumber: certificateNumber.trim() || '-',
        verifyUrl: verifyUrl.trim() || '#',
        imageUrl: imageUrl.trim(),
        description: description.trim() || `Sertifikat ${title.trim()} oleh ${issuer.trim()}.`,
      });

      setTitle('');
      setCertificateNumber('');
      setVerifyUrl('');
      setImageUrl('');
      setDescription('');
      onNotify('success', 'Sertifikat berhasil ditambahkan!');
      await loadCertificates();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menambah sertifikat.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDynamicCertificate(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      onNotify('success', 'Sertifikat dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus sertifikat.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-text-primary">Tambah Sertifikat</h3>

        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nama Sertifikat"
          className="w-full px-3.5 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-sm text-text-primary"
        />

        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            required
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="Penerbit"
            className="px-3 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-xs text-text-primary"
          />
          <input
            type="text"
            required
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            placeholder="Tanggal Terbit"
            className="px-3 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-xs text-text-primary"
          />
        </div>

        <input
          type="text"
          value={certificateNumber}
          onChange={(e) => setCertificateNumber(e.target.value)}
          placeholder="Nomor Sertifikat / Credential ID"
          className="w-full px-3.5 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-sm text-text-primary"
        />

        <input
          type="url"
          value={verifyUrl}
          onChange={(e) => setVerifyUrl(e.target.value)}
          placeholder="URL Verifikasi Sertifikat (opsional)"
          className="w-full px-3.5 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-sm text-text-primary"
        />

        <div className="flex items-center gap-2">
          <input
            type="url"
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="URL Foto Sertifikat"
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-xs text-text-primary"
          />
          <label className="cursor-pointer px-3.5 py-2.5 rounded-xl border border-text-secondary/25 text-xs font-bold text-text-primary hover:border-text-primary inline-flex items-center gap-1.5 shrink-0">
            <Upload className="w-3.5 h-3.5" />
            {uploading ? '...' : 'Upload'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => void handleImageUpload(e)}
              className="hidden"
            />
          </label>
        </div>

        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Deskripsi singkat sertifikat (opsional)..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-background/80 border border-text-secondary/20 text-sm text-text-primary"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-text-primary text-background font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {submitting ? 'Menyimpan...' : 'Simpan Sertifikat'}
        </button>
      </form>

      <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-text-primary">Sertifikat Tambahan (Supabase)</h3>
        {loading ? (
          <p className="text-sm text-text-secondary">Memuat sertifikat...</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center border border-dashed border-text-secondary/20 rounded-xl">
            Belum ada sertifikat tambahan dari Admin. Sertifikat bawaan tetap tampil di halaman utama.
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-text-secondary/15 bg-background/60"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-16 h-12 rounded-lg object-cover shrink-0 bg-thirdary"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-text-primary truncate">{cert.title}</p>
                    <p className="text-xs text-text-secondary truncate">
                      {cert.issuer} &bull; {cert.issueDate}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(cert.id)}
                  className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg shrink-0"
                  aria-label={`Hapus ${cert.title}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
