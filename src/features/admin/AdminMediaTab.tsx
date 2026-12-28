import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Copy, FileText, ImagePlus, RotateCcw, Save, Trash2, Upload } from 'lucide-react';
import { ImageCropModal, type CropAspectPreset } from '@/components/ui/ImageCropModal';
import { profileData } from '@/data/profileData';
import {
  deletePortfolioMedia,
  fetchSiteSettings,
  listPortfolioMedia,
  updateSiteSettings,
  uploadPortfolioDocument,
  uploadPortfolioMedia,
} from '@/services/adminService';
import type { AdminMediaFile } from '@/types/admin.types';

interface AdminMediaTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export function AdminMediaTab({ onNotify }: AdminMediaTabProps) {
  const [heroUrl, setHeroUrl] = useState(profileData.heroAvatarUrl);
  const [aboutUrl, setAboutUrl] = useState(profileData.avatarUrl);
  const [shortName, setShortName] = useState(profileData.shortName);
  const [heroBio, setHeroBio] = useState(profileData.heroBio);
  const [whoAmI, setWhoAmI] = useState(profileData.whoAmI);
  const [myApproach, setMyApproach] = useState(profileData.myApproach);
  const [statusText, setStatusText] = useState(profileData.personalDetails.status);
  const [cvUrl, setCvUrl] = useState('');

  const [gallery, setGallery] = useState<AdminMediaFile[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [cropPending, setCropPending] = useState<{
    file: File;
    target: 'hero' | 'about' | 'gallery';
    aspect: CropAspectPreset;
  } | null>(null);

  const loadData = useCallback(async () => {
    setLoadingGallery(true);
    try {
      const [settings, files] = await Promise.all([
        fetchSiteSettings(),
        listPortfolioMedia('gallery'),
      ]);
      if (settings?.hero_avatar_url) setHeroUrl(settings.hero_avatar_url);
      if (settings?.about_avatar_url) setAboutUrl(settings.about_avatar_url);
      if (settings?.short_name) setShortName(settings.short_name);
      if (settings?.hero_bio) setHeroBio(settings.hero_bio);
      if (settings?.who_am_i) setWhoAmI(settings.who_am_i);
      if (settings?.my_approach) setMyApproach(settings.my_approach);
      if (settings?.status_text) setStatusText(settings.status_text);
      if (settings?.cv_url) setCvUrl(settings.cv_url);
      setGallery(files);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal memuat media.');
    } finally {
      setLoadingGallery(false);
    }
  }, [onNotify]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleProfileUpload = (
    e: ChangeEvent<HTMLInputElement>,
    target: 'hero' | 'about'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setCropPending({
      file,
      target,
      aspect: target === 'about' ? '4:5' : 'original',
    });
  };

  const handleGalleryUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setCropPending({
      file,
      target: 'gallery',
      aspect: '1:1',
    });
  };

  const handleConfirmCrop = async (croppedFile: File) => {
    if (!cropPending) return;
    const { target } = cropPending;
    setCropPending(null);
    setUploadingKey(target);
    try {
      if (target === 'gallery') {
        await uploadPortfolioMedia(croppedFile, 'gallery');
        onNotify('success', 'Foto berhasil dipotong & ditambahkan ke galeri!');
        await loadData();
      } else {
        const publicUrl = await uploadPortfolioMedia(croppedFile, 'profile');
        if (target === 'hero') {
          await updateSiteSettings({ hero_avatar_url: publicUrl });
          setHeroUrl(publicUrl);
          onNotify('success', 'Foto Hero berhasil dipotong & diperbarui!');
        } else {
          await updateSiteSettings({ about_avatar_url: publicUrl });
          setAboutUrl(publicUrl);
          onNotify('success', 'Foto About berhasil dipotong & diperbarui!');
        }
      }
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal mengunggah foto.');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingKey('cv');
    try {
      const url = await uploadPortfolioDocument(file, 'cv');
      await updateSiteSettings({ cv_url: url });
      setCvUrl(url);
      onNotify('success', 'File CV PDF berhasil diunggah & disimpan!');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal mengunggah CV.');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleResetProfile = async (target: 'hero' | 'about') => {
    setUploadingKey(`reset-${target}`);
    try {
      if (target === 'hero') {
        await updateSiteSettings({ hero_avatar_url: null });
        setHeroUrl(profileData.heroAvatarUrl);
        onNotify('success', 'Foto Hero dikembalikan ke default.');
      } else {
        await updateSiteSettings({ about_avatar_url: null });
        setAboutUrl(profileData.avatarUrl);
        onNotify('success', 'Foto About dikembalikan ke default.');
      }
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal mereset foto.');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSaveProfileText = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateSiteSettings({
        short_name: shortName.trim() || null,
        hero_bio: heroBio.trim() || null,
        who_am_i: whoAmI.trim() || null,
        my_approach: myApproach.trim() || null,
        status_text: statusText.trim() || null,
        cv_url: cvUrl.trim() || null,
      });
      onNotify('success', 'Profil, bio & status situs berhasil disimpan!');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menyimpan profil.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDelete = async (path: string) => {
    try {
      await deletePortfolioMedia(path);
      setGallery((prev) => prev.filter((item) => item.path !== path));
      onNotify('success', 'Foto dihapus dari storage.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus foto.');
    }
  };

  const handleCopy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    onNotify('success', 'URL foto disalin ke clipboard.');
  };

  return (
    <div className="space-y-8">
      {/* Hero & About Profile Photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { key: 'hero' as const, label: 'Foto Utama (Hero)', url: heroUrl },
          { key: 'about' as const, label: 'Foto Profil (About Me)', url: aboutUrl },
        ].map((item) => (
          <div key={item.key} className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-text-primary">{item.label}</h3>
              <button
                type="button"
                disabled={uploadingKey === `reset-${item.key}`}
                onClick={() => void handleResetProfile(item.key)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Default
              </button>
            </div>

            <div className="aspect-[4/3] rounded-xl bg-thirdary/60 border border-text-secondary/15 overflow-hidden flex items-center justify-center">
              <img src={item.url} alt={item.label} className="w-full h-full object-contain" />
            </div>

            <label className="cursor-pointer w-full py-3 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              <Upload className="w-4 h-4" />
              {uploadingKey === item.key ? 'Mengunggah...' : `Ganti ${item.label}`}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                disabled={uploadingKey === item.key}
                onChange={(e) => void handleProfileUpload(e, item.key)}
                className="hidden"
              />
            </label>
          </div>
        ))}
      </div>

      {/* Profile, Bio, Status & CV Editor */}
      <form onSubmit={handleSaveProfileText} className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-text-primary">Edit Profil, Bio &amp; CV</h3>
            <p className="text-xs text-text-secondary">
              Ubah teks Hero, About Me, status ketersediaan, dan file CV PDF langsung tanpa edit kode.
            </p>
          </div>
          <label className="cursor-pointer px-4 py-2.5 rounded-xl border border-text-secondary/25 hover:border-text-primary text-xs font-bold text-text-primary inline-flex items-center gap-2">
            <FileText className="w-4 h-4" />
            {uploadingKey === 'cv' ? 'Mengunggah CV...' : 'Upload CV (PDF)'}
            <input
              type="file"
              accept="application/pdf"
              disabled={uploadingKey === 'cv'}
              onChange={(e) => void handleCvUpload(e)}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-secondary">Nama Panggilan (Hero)</label>
            <input
              type="text"
              value={shortName}
              onChange={(e) => setShortName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-secondary">Status Ketersediaan</label>
            <input
              type="text"
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-text-secondary">Bio Singkat (Hero)</label>
          <textarea
            rows={2}
            value={heroBio}
            onChange={(e) => setHeroBio(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-secondary">Who Am I (About)</label>
            <textarea
              rows={3}
              value={whoAmI}
              onChange={(e) => setWhoAmI(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-secondary">My Approach (About)</label>
            <textarea
              rows={3}
              value={myApproach}
              onChange={(e) => setMyApproach(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono underline text-text-secondary hover:text-text-primary"
            >
              CV aktif terpasang (lihat PDF)
            </a>
          ) : (
            <span className="text-xs text-text-secondary">Belum ada file CV PDF diunggah.</span>
          )}
          <button
            type="submit"
            disabled={savingProfile}
            className="px-5 py-2.5 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center gap-2 hover:opacity-90 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {savingProfile ? 'Menyimpan...' : 'Simpan Profil'}
          </button>
        </div>
      </form>

      {/* General Photo Gallery */}
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-text-primary">Galeri Foto &amp; Aset</h3>
            <p className="text-xs text-text-secondary">
              Upload foto untuk proyek, sertifikat, atau kebutuhan lain (maks. 5MB per file).
            </p>
          </div>
          <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center gap-2 hover:opacity-90 shrink-0">
            <ImagePlus className="w-4 h-4" />
            {uploadingKey === 'gallery' ? 'Mengunggah...' : 'Tambah Foto'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              disabled={uploadingKey === 'gallery'}
              onChange={(e) => void handleGalleryUpload(e)}
              className="hidden"
            />
          </label>
        </div>

        {loadingGallery ? (
          <p className="text-sm text-text-secondary py-6 text-center">Memuat galeri...</p>
        ) : gallery.length === 0 ? (
          <p className="text-sm text-text-secondary py-8 text-center border border-dashed border-text-secondary/20 rounded-xl">
            Belum ada foto di galeri. Klik <strong>Tambah Foto</strong> untuk mulai mengunggah.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.map((file) => (
              <div
                key={file.path}
                className="rounded-xl border border-text-secondary/15 bg-background/60 overflow-hidden flex flex-col"
              >
                <div className="aspect-square bg-thirdary overflow-hidden">
                  <img
                    src={file.publicUrl}
                    alt={file.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(file.publicUrl)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-secondary hover:text-text-primary"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Salin URL
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(file.path)}
                    aria-label={`Hapus ${file.name}`}
                    className="p-1 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <ImageCropModal
        file={cropPending?.file ?? null}
        defaultAspect={cropPending?.aspect ?? 'original'}
        onCancel={() => setCropPending(null)}
        onConfirm={(cropped) => void handleConfirmCrop(cropped)}
      />
    </div>
  );
}
