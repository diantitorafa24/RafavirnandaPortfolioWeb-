import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Briefcase, Cpu, Plus, Trash2 } from 'lucide-react';
import {
  createDynamicExperience,
  createDynamicSkill,
  deleteDynamicExperience,
  deleteDynamicSkill,
  fetchDynamicExperiences,
  fetchDynamicSkills,
} from '@/services/adminContentService';
import type { DynamicExperienceItem } from '@/types/admin.types';
import type { TechStackItem } from '@/types/portfolio.types';

interface AdminExperienceSkillsTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

const SKILL_CATEGORIES: TechStackItem['category'][] = [
  'Networking & Infrastructure',
  'Web Development',
  'Automation & Tools',
];

export function AdminExperienceSkillsTab({ onNotify }: AdminExperienceSkillsTabProps) {
  const [experiences, setExperiences] = useState<DynamicExperienceItem[]>([]);
  const [skills, setSkills] = useState<TechStackItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('Bekasi');
  const [period, setPeriod] = useState('2026 — Sekarang');
  const [summary, setSummary] = useState('');
  const [expSkills, setExpSkills] = useState('MikroTik, NOC, Troubleshooting');

  const [skillName, setSkillName] = useState('');
  const [skillCategory, setSkillCategory] = useState<TechStackItem['category']>('Web Development');
  const [savingExp, setSavingExp] = useState(false);
  const [savingSkill, setSavingSkill] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [expRows, skillRows] = await Promise.all([
        fetchDynamicExperiences(),
        fetchDynamicSkills(),
      ]);
      setExperiences(expRows);
      setSkills(skillRows);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleAddExperience = async (e: FormEvent) => {
    e.preventDefault();
    setSavingExp(true);
    try {
      await createDynamicExperience({
        role: role.trim(),
        organization: organization.trim(),
        location: location.trim(),
        period: period.trim(),
        summary: summary.trim(),
        skills: expSkills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setRole('');
      setOrganization('');
      setSummary('');
      onNotify('success', 'Pengalaman kerja berhasil ditambahkan!');
      await loadData();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menambah pengalaman.');
    } finally {
      setSavingExp(false);
    }
  };

  const handleAddSkill = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSkill(true);
    try {
      await createDynamicSkill({
        name: skillName.trim(),
        category: skillCategory,
        iconName: 'Code2',
      });
      setSkillName('');
      onNotify('success', 'Skill baru berhasil ditambahkan!');
      await loadData();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menambah skill.');
    } finally {
      setSavingSkill(false);
    }
  };

  const handleDeleteExp = async (id: string) => {
    try {
      await deleteDynamicExperience(id);
      setExperiences((prev) => prev.filter((item) => item.id !== id));
      onNotify('success', 'Pengalaman kerja dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus pengalaman.');
    }
  };

  const handleDeleteSkill = async (id: string) => {
    try {
      await deleteDynamicSkill(id);
      setSkills((prev) => prev.filter((item) => item.id !== id));
      onNotify('success', 'Skill dihapus.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menghapus skill.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Work Experience Manager */}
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
          <button
            type="submit"
            disabled={savingExp}
            className="w-full py-2.5 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {savingExp ? 'Menyimpan...' : 'Tambah Experience'}
          </button>
        </form>

        <div className="space-y-2.5 pt-2 border-t border-text-secondary/15">
          {loading ? (
            <p className="text-xs text-text-secondary">Memuat data...</p>
          ) : experiences.length === 0 ? (
            <p className="text-xs text-text-secondary">
              Belum ada Experience tambahan (data bawaan tetap tampil).
            </p>
          ) : (
            experiences.map((exp) => (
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
                <button
                  type="button"
                  onClick={() => void handleDeleteExp(exp.id)}
                  className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Tech Stack / Skills Manager */}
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
          <button
            type="submit"
            disabled={savingSkill}
            className="w-full py-2.5 rounded-xl bg-text-primary text-background font-bold text-xs inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {savingSkill ? 'Menyimpan...' : 'Tambah Skill'}
          </button>
        </form>

        <div className="space-y-2.5 pt-2 border-t border-text-secondary/15">
          {loading ? (
            <p className="text-xs text-text-secondary">Memuat data...</p>
          ) : skills.length === 0 ? (
            <p className="text-xs text-text-secondary">
              Belum ada Skill tambahan (data bawaan tetap tampil).
            </p>
          ) : (
            skills.map((sk) => (
              <div
                key={sk.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-text-secondary/15 bg-background/60"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-text-primary truncate">{sk.name}</p>
                  <p className="text-xs text-text-secondary truncate">{sk.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDeleteSkill(sk.id)}
                  className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
