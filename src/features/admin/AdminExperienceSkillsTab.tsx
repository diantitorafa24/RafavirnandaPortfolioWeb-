import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminExperiencePanel } from './AdminExperiencePanel';
import { AdminSkillsPanel } from './AdminSkillsPanel';
import {
  createDynamicExperience,
  createDynamicSkill,
  deleteDynamicExperience,
  deleteDynamicSkill,
  fetchDynamicExperiences,
  fetchDynamicSkills,
  updateDynamicExperience,
  updateDynamicSkill,
} from '@/services/adminContentService';
import type { DynamicExperienceItem } from '@/types/admin.types';
import type { TechStackItem } from '@/types/portfolio.types';

interface AdminExperienceSkillsTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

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
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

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

  const resetExpForm = () => {
    setEditingExpId(null);
    setRole('');
    setOrganization('');
    setLocation('Bekasi');
    setPeriod('2026 — Sekarang');
    setSummary('');
    setExpSkills('MikroTik, NOC, Troubleshooting');
  };

  const handleEditExp = (exp: DynamicExperienceItem, isStatic = false) => {
    setEditingExpId(isStatic ? null : exp.id);
    setRole(exp.role);
    setOrganization(exp.organization);
    setLocation(exp.location);
    setPeriod(exp.period);
    setSummary(exp.summary);
    setExpSkills(exp.skills.join(', '));
  };

  const handleAddExperience = async (e: FormEvent) => {
    e.preventDefault();
    setSavingExp(true);
    try {
      const payload = {
        role: role.trim(),
        organization: organization.trim(),
        location: location.trim(),
        period: period.trim(),
        summary: summary.trim(),
        skills: expSkills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      if (editingExpId) {
        await updateDynamicExperience(editingExpId, payload);
        onNotify('success', 'Pengalaman kerja berhasil diperbarui!');
      } else {
        await createDynamicExperience(payload);
        onNotify('success', 'Pengalaman kerja berhasil ditambahkan!');
      }
      resetExpForm();
      await loadData();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menyimpan pengalaman.');
    } finally {
      setSavingExp(false);
    }
  };

  const resetSkillForm = () => {
    setEditingSkillId(null);
    setSkillName('');
    setSkillCategory('Web Development');
  };

  const handleEditSkill = (sk: TechStackItem, isStatic = false) => {
    setEditingSkillId(isStatic ? null : sk.id);
    setSkillName(sk.name);
    setSkillCategory(sk.category);
  };

  const handleAddSkill = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSkill(true);
    try {
      const payload = {
        name: skillName.trim(),
        category: skillCategory,
        iconName: 'Code2',
      };
      if (editingSkillId) {
        await updateDynamicSkill(editingSkillId, payload);
        onNotify('success', 'Skill berhasil diperbarui!');
      } else {
        await createDynamicSkill(payload);
        onNotify('success', 'Skill baru berhasil ditambahkan!');
      }
      resetSkillForm();
      await loadData();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal menyimpan skill.');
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
      <AdminExperiencePanel
        experiences={experiences}
        loading={loading}
        role={role}
        setRole={setRole}
        organization={organization}
        setOrganization={setOrganization}
        location={location}
        setLocation={setLocation}
        period={period}
        setPeriod={setPeriod}
        summary={summary}
        setSummary={setSummary}
        expSkills={expSkills}
        setExpSkills={setExpSkills}
        savingExp={savingExp}
        editingExpId={editingExpId}
        handleAddExperience={handleAddExperience}
        resetExpForm={resetExpForm}
        handleEditExp={handleEditExp}
        handleDeleteExp={handleDeleteExp}
      />

      {/* Tech Stack / Skills Manager */}
      <AdminSkillsPanel
        skills={skills}
        loading={loading}
        skillName={skillName}
        setSkillName={setSkillName}
        skillCategory={skillCategory}
        setSkillCategory={setSkillCategory}
        savingSkill={savingSkill}
        editingSkillId={editingSkillId}
        handleAddSkill={handleAddSkill}
        resetSkillForm={resetSkillForm}
        handleEditSkill={handleEditSkill}
        handleDeleteSkill={handleDeleteSkill}
      />
    </div>
  );
}

