import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { ImageCropModal } from '@/components/ui/ImageCropModal';
import { certificatesData, type CertificateItem } from '@/data/certificatesData';
import {
  createDynamicCertificate,
  deleteDynamicCertificate,
  fetchDynamicCertificates,
  updateDynamicCertificate,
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
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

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

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setIssuer('ID-Networkers (IDN.ID)');
    setIssueDate('Desember 2026');
    setCertificateNumber('');
    setVerifyUrl('');
    setImageUrl('');
    setDescription('');
  };

  const handleEdit = (cert: CertificateItem, isStatic = false) => {
    setEditingId(isStatic ? null : cert.id);
    setTitle(cert.title);
    setIssuer(cert.issuer);
    setIssueDate(cert.issueDate);
    setCertificateNumber(cert.certificateNumber);
    setVerifyUrl(cert.verifyUrl === '#' ? '' : cert.verifyUrl);
    setImageUrl(cert.imageUrl);
    setDescription(cert.description);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setCropFile(file);
  };

  const handleConfirmCrop = async (croppedFile: File) => {
    setCropFile(null);
    setUploading(true);
    try {
      const url = await uploadPortfolioMedia(croppedFile, 'certificates');
      setImageUrl(url);
      onNotify('success', 'Foto sertifikat berhasil dipotong & diunggah.');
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

    const payload = {
      title: title.trim(),
      issuer: issuer.trim(),
      issueDate: issueDate.trim(),
      certificateNumber: certificateNumber.trim() || '-',
      verifyUrl: verifyUrl.trim() || '#',
      imageUrl: imageUrl.trim(),
      description: description.trim() || `Sertifikat ${title.trim()} oleh ${issuer.trim()}.`,
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateDynamicCertificate(editingId, payload);
        onNotify('success', 'Sertifikat berhasil diperbarui!');
      } else {
        await createDynamicCertificate(payload);
        onNotify('success', 'Sertifikat berhasil ditambahkan!');
      }
      resetForm();
      await loadCertificates();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menyimpan sertifikat.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDynamicCertificate(id);
      if (editingId === id) resetForm();
      setItems((prev) => prev.filter((item) => item.id !== id));
      onNotify('success', 'Sertifikat dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus sertifikat.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-text-primary">
            {editingId ? 'Edit Sertifikat' : 'Tambah Sertifikat'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-text-secondary hover:text-text-primary"
            >
              <X className="w-3.5 h-3.5" />
              Batal
            </button>
          )}
        </div>

        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nama Sertifikat"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            required
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="Penerbit"
            className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <input
            type="text"
            required
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            placeholder="Tanggal Terbit"
            className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
        </div>

        <input
          type="text"
          value={certificateNumber}
          onChange={(e) => setCertificateNumber(e.target.value)}
          placeholder="Nomor Sertifikat / Credential ID"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <input
          type="url"
          value={verifyUrl}
          onChange={(e) => setVerifyUrl(e.target.value)}
          placeholder="URL Verifikasi Sertifikat (opsional)"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <div className="space-y-2.5">
          {imageUrl.trim() && (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 aspect-[16/10]">
              <img
                src={imageUrl}
                alt="Preview foto sertifikat"
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                aria-label="Hapus foto sertifikat"
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 text-white hover:bg-black/90 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <div className="flex items-center gap-2">
            <input
              type="url"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="URL Foto Sertifikat"
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
            <label className="cursor-pointer px-3.5 py-2.5 rounded-xl bg-[#F97316]/10 border border-[#F97316]/30 text-xs font-bold text-[#F97316] hover:bg-[#F97316] hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? '...' : 'Pilih & Crop'}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => handleImageUpload(e)}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Deskripsi singkat sertifikat (opsional)..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-text-primary text-background font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {submitting ? 'Menyimpan...' : editingId ? 'Update Sertifikat' : 'Simpan Sertifikat'}
        </button>
      </form>

      <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-text-primary">Daftar Sertifikat</h3>
          <span className="font-mono text-xs text-text-secondary">
            {items.length} Supabase
          </span>
        </div>
        {loading ? (
          <p className="text-sm text-text-secondary">Memuat sertifikat...</p>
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
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(cert)}
                    className="p-2 text-text-secondary hover:text-text-primary hover:bg-text-secondary/10 rounded-lg"
                    aria-label={`Edit ${cert.title}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(cert.id)}
                    className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                    aria-label={`Hapus ${cert.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {certificatesData
              .filter(
                (c) =>
                  !items.some(
                    (d) =>
                      (d.certificateNumber || d.title).trim().toLowerCase() ===
                      (c.certificateNumber || c.title).trim().toLowerCase()
                  )
              )
              .map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-dashed border-text-secondary/20 bg-background/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="w-16 h-12 rounded-lg object-cover shrink-0 bg-thirdary"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-text-primary truncate">{cert.title}</p>
                        <span className="px-1.5 py-0.5 rounded bg-text-secondary/15 font-mono text-[10px] text-text-secondary shrink-0">
                          Bawaan
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary truncate">
                        {cert.issuer} &bull; {cert.issueDate}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEdit(cert, true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-text-primary hover:bg-text-secondary/10 rounded-lg shrink-0"
                    aria-label={`Edit ${cert.title}`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              ))}
          </div>
        )}
      </div>
      <ImageCropModal
        file={cropFile}
        defaultAspect="16:10"
        onCancel={() => setCropFile(null)}
        onConfirm={(cropped) => void handleConfirmCrop(cropped)}
      />
    </div>
  );
}
