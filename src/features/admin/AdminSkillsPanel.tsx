import type { Dispatch, FormEvent, SetStateAction } from 'react';
import { Cpu, Pencil, Plus, Trash2, X } from 'lucide-react';
import { techStackData } from '@/data/techStackData';
import type { TechStackItem } from '@/types/portfolio.types';

const SKILL_CATEGORIES: TechStackItem['category'][] = [
  'Networking & Infrastructure',
  'Web Development',
  'Automation & Tools',
];

interface AdminSkillsPanelProps {
  skills: TechStackItem[];
  loading: boolean;
  skillName: string;
  setSkillName: Dispatch<SetStateAction<string>>;
  skillCategory: TechStackItem['category'];
  setSkillCategory: Dispatch<SetStateAction<TechStackItem['category']>>;
  savingSkill: boolean;
  editingSkillId: string | null;
  handleAddSkill: (e: FormEvent) => Promise<void>;
  resetSkillForm: () => void;
  handleEditSkill: (sk: TechStackItem, isStatic?: boolean) => void;
  handleDeleteSkill: (id: string) => Promise<void>;
}

/** Tech Stack & Skills manager panel (form + list). State lives in the tab parent. */
export function AdminSkillsPanel({
  skills,
  loading,
  skillName,
  setSkillName,
  skillCategory,
  setSkillCategory,
  savingSkill,
  editingSkillId,
  handleAddSkill,
  resetSkillForm,
  handleEditSkill,
  handleDeleteSkill,
}: AdminSkillsPanelProps) {
  return (
    <>
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-text-primary" />
          <h3 className="text-lg font-bold text-text-primary">Tech Stack &amp; Skills</h3>
        </div>

        <form onSubmit={handleAddSkill} className="space-y-3">
          <input
            type="text"
            required
            value={skillName}
            onChange={(e) => setSkillName(e.target.value)}
            placeholder="Nama Skill / Tool (contoh: Docker, MikroTik)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          />
          <select
            value={skillCategory}
            onChange={(e) => setSkillCategory(e.target.value as TechStackItem['category'])}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#141418] border border-slate-300 dark:border-white/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-400 focus:outline-none focus:border-slate-900 dark:focus:border-white"
          >
            {SKILL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={savingSkill}
              className="flex-1 py-2.5 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              {savingSkill
                ? 'Menyimpan...'
                : editingSkillId
                  ? 'Simpan Perubahan Skill'
                  : 'Tambah Skill'}
            </button>
            {editingSkillId && (
              <button
                type="button"
                onClick={resetSkillForm}
                className="px-3 py-2.5 rounded-xl border border-text-secondary/25 text-xs font-semibold text-text-secondary hover:text-text-primary inline-flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="space-y-2.5 pt-2 border-t border-text-secondary/15 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
          {loading ? (
            <p className="text-xs text-text-secondary">Memuat data...</p>
          ) : (
            <>
              {skills.map((sk) => (
                <div
                  key={sk.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-text-secondary/15 bg-background/60"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-text-primary truncate">{sk.name}</p>
                    <p className="text-xs text-text-secondary truncate">{sk.category}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEditSkill(sk)}
                      aria-label="Edit skill"
                      className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-text-secondary/10 rounded-lg"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteSkill(sk.id)}
                      aria-label="Hapus skill"
                      className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {techStackData
                .filter(
                  (s) =>
                    !skills.some(
                      (d) =>
                        d.replacedStaticId === s.id ||
                        d.name.trim().toLowerCase() === s.name.trim().toLowerCase()
                    )
                )
                .map((sk) => (
                  <div
                    key={sk.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-dashed border-text-secondary/20 bg-background/40"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-text-primary truncate">{sk.name}</p>
                        <span className="px-1.5 py-0.5 rounded bg-text-secondary/15 font-mono text-[10px] text-text-secondary shrink-0">
                          Bawaan
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary truncate">{sk.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEditSkill(sk, true)}
                      aria-label={`Edit ${sk.name}`}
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

