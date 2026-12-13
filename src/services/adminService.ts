import type { Session } from '@supabase/supabase-js';
import type { CertificateItem } from '@/data/certificatesData';
import type { ProjectItem } from '@/types/portfolio.types';
import type {
  AdminContactMessage,
  AdminMediaFile,
  CreateCertificateInput,
  CreateProjectInput,
  DailyVisitPoint,
  DashboardSummary,
  SiteSettings,
  SiteVisitLog,
} from '@/types/admin.types';
import { validateAvatarFile } from '@/utils/imageValidation';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const MEDIA_BUCKET = 'portfolio-media';
const OWNER_EMAIL =
  (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim().toLowerCase() ||
  'diantitorafa24@gmail.com';

export function isOwnerSession(session: Session | null): boolean {
  return Boolean(session?.user?.email && session.user.email.toLowerCase() === OWNER_EMAIL);
}

function requireClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Koneksi Supabase belum dikonfigurasi di .env.');
  }
  return supabase;
}

export async function getAdminSession(): Promise<Session | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data } = await supabase.auth.getSession();
  const session = data.session ?? null;
  if (session && !isOwnerSession(session)) {
    await supabase.auth.signOut();
    return null;
  }
  return session;
}

export async function signInAdmin(email: string, password: string): Promise<Session> {
  const client = requireClient();
  const normalized = email.trim().toLowerCase();
  if (normalized !== OWNER_EMAIL) {
    throw new Error('Akses ditolak: halaman admin hanya untuk pemilik situs.');
  }
  const { data, error } = await client.auth.signInWithPassword({ email: normalized, password });
  if (error || !data.session) {
    throw new Error(error?.message || 'Login gagal. Periksa email dan password admin.');
  }
  if (!isOwnerSession(data.session)) {
    await client.auth.signOut();
    throw new Error('Akses ditolak: akun ini bukan pemilik situs.');
  }
  return data.session;
}

export async function signOutAdmin(): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.auth.signOut();
}

export async function uploadPortfolioMedia(file: File, folder = 'gallery'): Promise<string> {
  const client = requireClient();
  const validation = validateAvatarFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const safeName = file.name.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 32);
  const path = `${folder}/${Date.now()}-${safeName}.${ext}`;

  const { error } = await client.storage.from(MEDIA_BUCKET).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(error.message || 'Gagal mengunggah foto ke Supabase Storage.');
  }

  const { data } = client.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function listPortfolioMedia(folder = 'gallery'): Promise<AdminMediaFile[]> {
  const client = requireClient();
  const { data, error } = await client.storage.from(MEDIA_BUCKET).list(folder, {
    limit: 50,
    sortBy: { column: 'created_at', order: 'desc' },
  });

  if (error) {
    throw new Error(error.message || 'Gagal memuat daftar foto.');
  }

  return (data ?? [])
    .filter((item) => item.name && !item.name.startsWith('.'))
    .map((item) => {
      const path = `${folder}/${item.name}`;
      const { data: urlData } = client.storage.from(MEDIA_BUCKET).getPublicUrl(path);
      return {
        name: item.name,
        path,
        publicUrl: urlData.publicUrl,
        createdAt: item.created_at ?? '',
      };
    });
}

export async function deletePortfolioMedia(path: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.storage.from(MEDIA_BUCKET).remove([path]);
  if (error) throw new Error(error.message || 'Gagal menghapus file.');
}

export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase
    .from('site_settings')
    .select('id, hero_avatar_url, about_avatar_url, updated_at')
    .eq('id', 'default')
    .maybeSingle();
  if (error) return null;
  return data as SiteSettings | null;
}

export async function updateSiteSettings(
  patch: Partial<Pick<SiteSettings, 'hero_avatar_url' | 'about_avatar_url'>>
): Promise<void> {
  const client = requireClient();
  const { error } = await client
    .from('site_settings')
    .upsert({ id: 'default', ...patch, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message || 'Gagal menyimpan pengaturan foto.');
}

export async function fetchDynamicProjects(): Promise<ProjectItem[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];

  return data.map((row) => ({
    id: String(row.id),
    title: String(row.title),
    category: String(row.category),
    status: String(row.status),
    shortDescription: String(row.short_description),
    fullDescription: String(row.full_description),
    features: Array.isArray(row.features) ? row.features : [],
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    thumbnailUrl: String(row.thumbnail_url),
    liveUrl: row.live_url ? String(row.live_url) : undefined,
    repoUrl: row.repo_url ? String(row.repo_url) : undefined,
    year: String(row.year),
  }));
}

export async function createDynamicProject(input: CreateProjectInput): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('portfolio_projects').insert({
    title: input.title,
    category: input.category,
    status: input.status,
    short_description: input.shortDescription,
    full_description: input.fullDescription,
    features: input.features,
    tech_stack: input.techStack,
    thumbnail_url: input.thumbnailUrl,
    live_url: input.liveUrl || null,
    repo_url: input.repoUrl || null,
    year: input.year,
  });
  if (error) throw new Error(error.message || 'Gagal menambah proyek.');
}

export async function deleteDynamicProject(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('portfolio_projects').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus proyek.');
}

export async function fetchDynamicCertificates(): Promise<CertificateItem[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('portfolio_certificates')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return [];

  return data.map((row) => ({
    id: String(row.id),
    title: String(row.title),
    issuer: String(row.issuer),
    certificateNumber: String(row.certificate_number),
    issueDate: String(row.issue_date),
    verifyUrl: String(row.verify_url),
    imageUrl: String(row.image_url),
    description: String(row.description ?? ''),
  }));
}

export async function createDynamicCertificate(input: CreateCertificateInput): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('portfolio_certificates').insert({
    title: input.title,
    issuer: input.issuer,
    certificate_number: input.certificateNumber,
    issue_date: input.issueDate,
    verify_url: input.verifyUrl,
    image_url: input.imageUrl,
    description: input.description,
  });
  if (error) throw new Error(error.message || 'Gagal menambah sertifikat.');
}

export async function deleteDynamicCertificate(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('portfolio_certificates').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus sertifikat.');
}

export async function fetchContactMessages(): Promise<AdminContactMessage[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('contact_messages')
    .select('id, sender_name, sender_email, message, created_at')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message || 'Gagal memuat pesan masuk.');
  return (data ?? []) as AdminContactMessage[];
}

export async function deleteContactMessage(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('contact_messages').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus pesan.');
}

export async function deleteVisitorComment(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('comments').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus komentar.');
}

/**
 * Fetches visitor analytics and content counts for the Admin Dashboard overview.
 */
export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const client = requireClient();

  const [visitsRes, messagesRes, commentsRes, projectsRes, certsRes] = await Promise.all([
    client
      .from('site_visits')
      .select('id, page_path, referrer, device_type, browser, screen_size, visited_at', {
        count: 'exact',
      })
      .order('visited_at', { ascending: false })
      .limit(250),
    client.from('contact_messages').select('id', { count: 'exact', head: true }),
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

  // Build 7-day date buckets oldest -> newest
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

  for (const v of visits) {
    const dayKey = (v.visited_at ?? '').slice(0, 10);
    if (dayKey === todayKey) todayVisits++;
    if (dayMap.has(dayKey)) {
      dayMap.set(dayKey, (dayMap.get(dayKey) ?? 0) + 1);
      last7DaysVisits++;
    }
    if (v.device_type === 'Mobile') mobileVisits++;
    else desktopVisits++;
  }

  const dailySeries: DailyVisitPoint[] = dayLabels.map(({ key, label }) => ({
    dateLabel: label,
    count: dayMap.get(key) ?? 0,
  }));

  return {
    totalVisits: visitsRes.count ?? visits.length,
    todayVisits,
    last7DaysVisits,
    mobileVisits,
    desktopVisits,
    messagesCount: messagesRes.count ?? 0,
    commentsCount: commentsRes.count ?? 0,
    dynamicProjectsCount: projectsRes.count ?? 0,
    dynamicCertificatesCount: certsRes.count ?? 0,
    dailySeries,
    recentVisits: visits.slice(0, 20),
  };
}
