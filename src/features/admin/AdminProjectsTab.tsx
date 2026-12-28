import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Star, Trash2, Upload, X } from 'lucide-react';
import { ImageCropModal } from '@/components/ui/ImageCropModal';
import { projectsData } from '@/data/projectsData';
import {
  createDynamicProject,
  deleteDynamicProject,
  fetchDynamicProjects,
  updateDynamicProject,
  uploadPortfolioMedia,
} from '@/services/adminService';
import type { ProjectItem } from '@/types/portfolio.types';

interface AdminProjectsTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export function AdminProjectsTab({ onNotify }: AdminProjectsTabProps) {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingStaticId, setEditingStaticId] = useState<string | null>(null);
  const [editingFeatures, setEditingFeatures] = useState<string[]>([]);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Application');
  const [status, setStatus] = useState('Production');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [techStack, setTechStack] = useState('React, TypeScript, Tailwind CSS');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await fetchDynamicProjects());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const resetForm = () => {
    setEditingId(null);
    setEditingStaticId(null);
    setEditingFeatures([]);
    setTitle('');
    setCategory('Web Application');
    setStatus('Production');
    setYear(String(new Date().getFullYear()));
    setShortDescription('');
    setFullDescription('');
    setTechStack('React, TypeScript, Tailwind CSS');
    setThumbnailUrl('');
    setLiveUrl('');
    setRepoUrl('');
    setIsFeatured(false);
  };

  const handleEdit = (item: ProjectItem, isStatic = false) => {
    setEditingId(isStatic ? null : item.id);
    setEditingStaticId(isStatic ? item.id : item.replacedStaticId ?? null);
    setEditingFeatures(item.features ?? []);
    setTitle(item.title);
    setCategory(item.category);
    setStatus(item.status);
    setYear(item.year);
    setShortDescription(item.shortDescription);
    setFullDescription(item.fullDescription);
    setTechStack(item.techStack.join(', '));
    setThumbnailUrl(item.thumbnailUrl);
    setLiveUrl(item.liveUrl ?? '');
    setRepoUrl(item.repoUrl ?? '');
    setIsFeatured(Boolean(item.isFeatured));
  };

  const handleThumbUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setCropFile(file);
  };

  const handleConfirmCrop = async (croppedFile: File) => {
    setCropFile(null);
    setUploading(true);
    try {
      const url = await uploadPortfolioMedia(croppedFile, 'projects');
      setThumbnailUrl(url);
      onNotify('success', 'Thumbnail proyek berhasil dipotong & diunggah.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal upload thumbnail.');
    } finally {
      setUploading(false);
    }
  };

  const isFieldMode =
    category.trim().toLowerCase() === 'proyek lapangan' ||
    category.trim().toLowerCase() === 'field project';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isFieldMode && !thumbnailUrl.trim()) {
      onNotify('error', 'Upload atau isi URL thumbnail karya terlebih dahulu.');
      return;
    }

    const payload = {
      title: title.trim(),
      category: category.trim(),
      status: status.trim(),
      year: year.trim(),
      shortDescription: shortDescription.trim(),
      fullDescription: (fullDescription || shortDescription).trim(),
      features: editingFeatures,
      techStack: techStack
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      thumbnailUrl: thumbnailUrl.trim() || '/images/projects/portfolio-web.jpg',
      liveUrl: liveUrl.trim() || undefined,
      repoUrl: repoUrl.trim() || undefined,
      isFeatured,
      replacedStaticId: editingStaticId ?? undefined,
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateDynamicProject(editingId, payload);
        onNotify('success', 'Proyek berhasil diperbarui!');
      } else {
        await createDynamicProject(payload);
        onNotify(
          'success',
          editingStaticId ? 'Proyek berhasil diperbarui!' : 'Proyek baru berhasil ditambahkan!'
        );
      }
      resetForm();
      await loadProjects();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menyimpan proyek.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDynamicProject(id);
      if (editingId === id) resetForm();
      setItems((prev) => prev.filter((item) => item.id !== id));
      onNotify('success', 'Proyek berhasil dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus proyek.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-text-primary">
            {editingId || editingStaticId ? 'Edit Proyek' : 'Tambah Proyek Baru'}
          </h3>
          {(editingId || editingStaticId) && (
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

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-background/60 border border-text-secondary/15">
          <button
            type="button"
            onClick={() => {
              if (isFieldMode) {
                setCategory('Web Development');
                setStatus('Production');
              }
            }}
            className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
              !isFieldMode
                ? 'bg-text-primary text-background'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Karya Digital
          </button>
          <button
            type="button"
            onClick={() => {
              setCategory('Proyek Lapangan');
              if (status === 'Production') setStatus('Jakarta');
            }}
            className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
              isFieldMode
                ? 'bg-text-primary text-background'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Proyek Lapangan
          </button>
        </div>

        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={isFieldMode ? 'Nama Klien / Proyek (misal: OSAVE Tangerang)' : 'Judul Karya'}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <div className="grid grid-cols-3 gap-2.5">
          <input
            type="text"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Kategori"
            className="col-span-1 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <input
            type="text"
            required
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder={isFieldMode ? 'Lokasi' : 'Status'}
            className="col-span-1 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <input
            type="text"
            required
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Tahun"
            className="col-span-1 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
        </div>

        <textarea
          required
          rows={2}
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          placeholder={
            isFieldMode
              ? 'Scope pekerjaan (misal: Server Rack Migration & Cabling)'
              : 'Ringkasan singkat karya...'
          }
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <textarea
          rows={3}
          value={fullDescription}
          onChange={(e) => setFullDescription(e.target.value)}
          placeholder={
            isFieldMode
              ? 'Daftar tanggung jawab (1 poin per baris)...'
              : 'Deskripsi lengkap (opsional)...'
          }
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        <input
          type="text"
          value={techStack}
          onChange={(e) => setTechStack(e.target.value)}
          placeholder="Tech Stack / Perangkat (pisahkan dengan koma)"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
        />

        {!isFieldMode && (
          <div className="space-y-2.5">
            {thumbnailUrl.trim() && (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 aspect-[16/10]">
                <img
                  src={thumbnailUrl}
                  alt="Preview thumbnail karya"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setThumbnailUrl('')}
                  aria-label="Hapus thumbnail"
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
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="URL Foto Thumbnail Karya"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
              />
              <label className="cursor-pointer px-3.5 py-2.5 rounded-xl bg-[#F97316]/10 border border-[#F97316]/30 text-xs font-bold text-[#F97316] hover:bg-[#F97316] hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? '...' : 'Pilih & Crop'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleThumbUpload(e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="url"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="Live URL (opsional)"
            className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <input
            type="url"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="Repo URL (opsional)"
            className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
        </div>

        <label className="flex items-center gap-2.5 text-xs font-semibold text-text-primary cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="w-4 h-4 rounded accent-text-primary"
          />
          Pin sebagai Proyek Unggulan (tampil paling atas)
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-text-primary text-background font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {submitting
            ? 'Menyimpan...'
            : editingId || editingStaticId
              ? 'Update Proyek'
              : 'Simpan Proyek'}
        </button>
      </form>

      <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-text-primary">Daftar Proyek</h3>
          <span className="font-mono text-xs text-text-secondary">
            {items.length} Supabase
          </span>
        </div>
        {loading ? (
          <p className="text-sm text-text-secondary">Memuat proyek...</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-text-secondary/15 bg-background/60"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-16 h-12 rounded-lg object-cover shrink-0 bg-thirdary"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      {item.isFeatured && (
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                      )}
                      <p className="text-sm font-bold text-text-primary truncate">{item.title}</p>
                    </div>
                    <p className="text-xs text-text-secondary truncate">
                      {item.category} &bull; {item.year}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="p-2 text-text-secondary hover:text-text-primary hover:bg-text-secondary/10 rounded-lg"
                    aria-label={`Edit ${item.title}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item.id)}
                    className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                    aria-label={`Hapus ${item.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {projectsData
              .filter(
                (p) =>
                  !items.some(
                    (d) =>
                      d.replacedStaticId === p.id ||
                      d.title.trim().toLowerCase() === p.title.trim().toLowerCase()
                  )
              )
              .map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-dashed border-text-secondary/20 bg-background/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-16 h-12 rounded-lg object-cover shrink-0 bg-thirdary"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-text-primary truncate">{item.title}</p>
                        <span className="px-1.5 py-0.5 rounded bg-text-secondary/15 font-mono text-[10px] text-text-secondary shrink-0">
                          Bawaan
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary truncate">
                        {item.category} &bull; {item.year}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEdit(item, true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-text-primary hover:bg-text-secondary/10 rounded-lg shrink-0"
                    aria-label={`Edit ${item.title}`}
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
