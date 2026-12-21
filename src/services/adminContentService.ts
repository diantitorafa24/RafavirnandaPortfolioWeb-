import type {
  CreateExperienceInput,
  CreateSkillInput,
  DailyVisitPoint,
  DashboardSummary,
  DynamicExperienceItem,
  ReferrerStat,
  SiteVisitLog,
} from '@/types/admin.types';
import type { TechStackItem } from '@/types/portfolio.types';
import { requireAdminClient } from './adminService';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const STATIC_MARKER_PREFIX = '__static:';

function encodeSkillsWithStaticMarker(skills: string[], replacedStaticId?: string): string[] {
  const clean = skills.filter((s) => !s.startsWith(STATIC_MARKER_PREFIX));
  if (replacedStaticId) {
    clean.push(`${STATIC_MARKER_PREFIX}${replacedStaticId}`);
  }
  return clean;
}

function encodeIconWithStaticMarker(iconName: string, replacedStaticId?: string): string {
  const baseIcon = (iconName || 'Code2').split('|')[0];
  return replacedStaticId ? `${baseIcon}|${replacedStaticId}` : baseIcon;
}

export async function fetchDynamicExperiences(): Promise<DynamicExperienceItem[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('portfolio_experiences')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];

  return data.map((row) => {
    const rawSkills = Array.isArray(row.skills) ? (row.skills as string[]) : [];
    const marker = rawSkills.find((s) => typeof s === 'string' && s.startsWith(STATIC_MARKER_PREFIX));
    return {
      id: String(row.id),
      role: String(row.role),
      organization: String(row.organization),
      location: String(row.location),
      period: String(row.period),
      summary: String(row.summary),
      skills: rawSkills.filter((s) => typeof s === 'string' && !s.startsWith(STATIC_MARKER_PREFIX)),
      replacedStaticId: marker ? marker.slice(STATIC_MARKER_PREFIX.length) : undefined,
    };
  });
}

export async function createDynamicExperience(input: CreateExperienceInput): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('portfolio_experiences').insert({
    role: input.role,
    organization: input.organization,
    location: input.location,
    period: input.period,
    summary: input.summary,
    skills: encodeSkillsWithStaticMarker(input.skills, input.replacedStaticId),
  });
  if (error) throw new Error(error.message || 'Gagal menambah pengalaman kerja.');
}

export async function updateDynamicExperience(
  id: string,
  input: CreateExperienceInput
): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client
    .from('portfolio_experiences')
    .update({
      role: input.role,
      organization: input.organization,
      location: input.location,
      period: input.period,
      summary: input.summary,
      skills: encodeSkillsWithStaticMarker(input.skills, input.replacedStaticId),
    })
    .eq('id', id);
  if (error) throw new Error(error.message || 'Gagal memperbarui pengalaman kerja.');
}

export async function deleteDynamicExperience(id: string): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('portfolio_experiences').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus pengalaman kerja.');
}

export async function fetchDynamicSkills(): Promise<TechStackItem[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('portfolio_skills')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];

  return data.map((row) => {
    const rawIcon = String(row.icon_name || 'Code2');
    const [iconName, replacedStaticId] = rawIcon.split('|');
    return {
      id: String(row.id),
      name: String(row.name),
      category: row.category as TechStackItem['category'],
      iconName: iconName || 'Code2',
      replacedStaticId: replacedStaticId || undefined,
    };
  });
}

export async function createDynamicSkill(input: CreateSkillInput): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('portfolio_skills').insert({
    name: input.name,
    category: input.category,
    icon_name: encodeIconWithStaticMarker(input.iconName, input.replacedStaticId),
  });
  if (error) throw new Error(error.message || 'Gagal menambah skill.');
}

export async function updateDynamicSkill(id: string, input: CreateSkillInput): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client
    .from('portfolio_skills')
    .update({
      name: input.name,
      category: input.category,
      icon_name: encodeIconWithStaticMarker(input.iconName, input.replacedStaticId),
    })
    .eq('id', id);
  if (error) throw new Error(error.message || 'Gagal memperbarui skill.');
}

export async function deleteDynamicSkill(id: string): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('portfolio_skills').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus skill.');
}

export async function clearAllSiteVisits(): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client
    .from('site_visits')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (error) throw new Error(error.message || 'Gagal membersihkan log kunjungan.');
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const client = requireAdminClient();

  const [visitsRes, messagesRes, unreadRes, commentsRes, projectsRes, certsRes] =
    await Promise.all([
      client
        .from('site_visits')
        .select('id, page_path, referrer, device_type, browser, screen_size, visited_at', {
          count: 'exact',
        })
        .order('visited_at', { ascending: false })
        .limit(250),
      client.from('contact_messages').select('id', { count: 'exact', head: true }),
      client
        .from('contact_messages')
        .select('id', { count: 'exact', head: true })
        .eq('is_read', false),
      client.from('comments').select('id', { count: 'exact', head: true }),
      client.from('portfolio_projects').select('id', { count: 'exact', head: true }),
      client.from('portfolio_certificates').select('id', { count: 'exact', head: true }),
    ]);

  if (visitsRes.error) {
    throw new Error(
      visitsRes.error.message ||
        'Gagal memuat data pengunjung. Pastikan supabase/admin_schema.sql sudah dijalankan.'
    );
  }

  const visits = (visitsRes.data ?? []) as SiteVisitLog[];
  const now = new Date();
  const todayKey = now.toISOString().slice(0, 10);

  const dayMap = new Map<string, number>();
  const dayLabels: Array<{ key: string; label: string }> = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
    dayMap.set(key, 0);
    dayLabels.push({ key, label });
  }

  let todayVisits = 0;
  let last7DaysVisits = 0;
  let mobileVisits = 0;
  let desktopVisits = 0;
  const refMap = new Map<string, number>();

  for (const v of visits) {
    const dayKey = (v.visited_at ?? '').slice(0, 10);
    if (dayKey === todayKey) todayVisits++;
    if (dayMap.has(dayKey)) {
      dayMap.set(dayKey, (dayMap.get(dayKey) ?? 0) + 1);
      last7DaysVisits++;
    }
    if (v.device_type === 'Mobile') mobileVisits++;
    else desktopVisits++;

    const src = v.referrer || 'Direct';
    refMap.set(src, (refMap.get(src) ?? 0) + 1);
  }

  const dailySeries: DailyVisitPoint[] = dayLabels.map(({ key, label }) => ({
    dateLabel: label,
    count: dayMap.get(key) ?? 0,
  }));

  const topReferrers: ReferrerStat[] = Array.from(refMap.entries())
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalVisits: visitsRes.count ?? visits.length,
    todayVisits,
    last7DaysVisits,
    mobileVisits,
    desktopVisits,
    messagesCount: messagesRes.count ?? 0,
    unreadMessagesCount: unreadRes.count ?? 0,
    commentsCount: commentsRes.count ?? 0,
    dynamicProjectsCount: projectsRes.count ?? 0,
    dynamicCertificatesCount: certsRes.count ?? 0,
    dailySeries,
    topReferrers,
    recentVisits: visits.slice(0, 20),
  };
}
