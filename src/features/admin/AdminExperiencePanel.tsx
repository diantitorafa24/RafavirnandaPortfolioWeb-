import type { Dispatch, FormEvent, SetStateAction } from 'react';
import { Briefcase, Pencil, Plus, Trash2, X } from 'lucide-react';
import { profileData } from '@/data/profileData';
import type { DynamicExperienceItem } from '@/types/admin.types';

interface AdminExperiencePanelProps {
  experiences: DynamicExperienceItem[];
  loading: boolean;
  role: string;
  setRole: Dispatch<SetStateAction<string>>;
  organization: string;
  setOrganization: Dispatch<SetStateAction<string>>;
  location: string;
  setLocation: Dispatch<SetStateAction<string>>;
  period: string;
  setPeriod: Dispatch<SetStateAction<string>>;
  summary: string;
  setSummary: Dispatch<SetStateAction<string>>;
  expSkills: string;
  setExpSkills: Dispatch<SetStateAction<string>>;
  savingExp: boolean;
  editingExpId: string | null;
  handleAddExperience: (e: FormEvent) => Promise<void>;
  resetExpForm: () => void;
  handleEditExp: (exp: DynamicExperienceItem, isStatic?: boolean) => void;
  handleDeleteExp: (id: string) => Promise<void>;
}

/** Work Experience manager panel (form + list). State lives in the tab parent. */
export function AdminExperiencePanel({
  experiences,
  loading,
  role,
  setRole,
  organization,
  setOrganization,
  location,
  setLocation,
  period,
  setPeriod,
  summary,
  setSummary,
  expSkills,
  setExpSkills,
  savingExp,
  editingExpId,
  handleAddExperience,
  resetExpForm,
  handleEditExp,
  handleDeleteExp,
}: AdminExperiencePanelProps) {
  return (
    <>
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-text-primary" />
          <h3 className="text-lg font-bold text-text-primary">Work Experience</h3>
        </div>

        <form onSubmit={handleAddExperience} className="space-y-3">
          <input
            type="text"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Jabatan / Role (contoh: NOC Engineer)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Perusahaan / Instansi"
              className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Lokasi"
              className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
            />
          </div>
          <input
            type="text"
            required
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            placeholder="Periode (contoh: Oktober 2026 — Sekarang)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <textarea
            required
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Ringkasan tugas & pencapaian..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <input
            type="text"
            value={expSkills}
            onChange={(e) => setExpSkills(e.target.value)}
            placeholder="Tag Skill (pisahkan dengan koma)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={savingExp}
              className="flex-1 py-2.5 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              {savingExp
                ? 'Menyimpan...'
                : editingExpId
                  ? 'Simpan Perubahan'
                  : 'Tambah Experience'}
            </button>
            {editingExpId && (
              <button
                type="button"
                onClick={resetExpForm}
                className="px-3 py-2.5 rounded-xl border border-text-secondary/25 text-xs font-semibold text-text-secondary hover:text-text-primary inline-flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="space-y-2.5 pt-2 border-t border-text-secondary/15">
          {loading ? (
            <p className="text-xs text-text-secondary">Memuat data...</p>
          ) : (
            <>
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="flex items-start justify-between gap-3 p-3 rounded-xl border border-text-secondary/15 bg-background/60"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-text-primary truncate">{exp.role}</p>
                    <p className="text-xs text-text-secondary truncate">
                      {exp.organization} &bull; {exp.period}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEditExp(exp)}
                      aria-label="Edit pengalaman"
                      className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-text-secondary/10 rounded-lg"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteExp(exp.id)}
                      aria-label="Hapus pengalaman"
                      className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {profileData.experience
                .filter(
                  (e) =>
                    !experiences.some(
                      (d) =>
                        d.replacedStaticId === e.id ||
                        (d.role.trim().toLowerCase() === e.role.trim().toLowerCase() &&
                          d.organization.trim().toLowerCase() === e.organization.trim().toLowerCase())
                    )
                )
                .map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl border border-dashed border-text-secondary/20 bg-background/40"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-text-primary truncate">{exp.role}</p>
                        <span className="px-1.5 py-0.5 rounded bg-text-secondary/15 font-mono text-[10px] text-text-secondary shrink-0">
                          Bawaan
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary truncate">
                        {exp.organization} &bull; {exp.period}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEditExp(exp, true)}
                      aria-label={`Edit ${exp.role}`}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-text-primary hover:bg-text-secondary/10 rounded-lg shrink-0"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                ))}
            </>
          )}
        </div>
      </div>
    </>
  );
}

