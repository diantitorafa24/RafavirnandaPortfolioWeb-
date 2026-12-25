import type { Session } from '@supabase/supabase-js';
import type { CertificateItem } from '@/data/certificatesData';
import type { ProjectItem } from '@/types/portfolio.types';
import type {
  AdminContactMessage,
  AdminMediaFile,
  CreateCertificateInput,
  CreateProjectInput,
  SiteSettings,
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

export function requireAdminClient() {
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
  const client = requireAdminClient();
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

export function subscribeAdminAuth(
  onSessionChange: (session: Session | null) => void
): () => void {
  if (!isSupabaseConfigured || !supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
    if (nextSession && !isOwnerSession(nextSession)) {
      void signOutAdmin();
      onSessionChange(null);
      return;
    }
    onSessionChange(nextSession);
  });
  return () => data.subscription.unsubscribe();
}

export async function uploadPortfolioMedia(file: File, folder = 'gallery'): Promise<string> {
  const client = requireAdminClient();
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
  if (error) throw new Error(error.message || 'Gagal mengunggah foto ke Supabase Storage.');

  const { data } = client.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function uploadPortfolioDocument(file: File, folder = 'cv'): Promise<string> {
  const client = requireAdminClient();
  if (file.type !== 'application/pdf') {
    throw new Error('File CV harus berformat PDF.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Ukuran file PDF maksimal 5MB.');
  }
  const path = `${folder}/${Date.now()}-cv.pdf`;
  const { error } = await client.storage.from(MEDIA_BUCKET).upload(path, file, {
    contentType: 'application/pdf',
    upsert: false,
  });
  if (error) throw new Error(error.message || 'Gagal mengunggah PDF.');
  const { data } = client.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function listPortfolioMedia(folder = 'gallery'): Promise<AdminMediaFile[]> {
  const client = requireAdminClient();
  const { data, error } = await client.storage.from(MEDIA_BUCKET).list(folder, {
    limit: 50,
    sortBy: { column: 'created_at', order: 'desc' },
  });
  if (error) throw new Error(error.message || 'Gagal memuat daftar foto.');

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
  const client = requireAdminClient();
  const { error } = await client.storage.from(MEDIA_BUCKET).remove([path]);
  if (error) throw new Error(error.message || 'Gagal menghapus file.');
}

export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();
  if (error) return null;
  return data as SiteSettings | null;
}

export async function updateSiteSettings(
  patch: Partial<Omit<SiteSettings, 'id' | 'updated_at'>>
): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client
    .from('site_settings')
    .upsert({ id: 'default', ...patch, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message || 'Gagal menyimpan pengaturan situs.');
}

const STATIC_MARKER_PREFIX = '__static:';

function encodeFeaturesWithStaticMarker(features: string[], replacedStaticId?: string): string[] {
  const clean = features.filter((f) => !f.startsWith(STATIC_MARKER_PREFIX));
  if (replacedStaticId) {
    clean.push(`${STATIC_MARKER_PREFIX}${replacedStaticId}`);
  }
  return clean;
}

export async function fetchDynamicProjects(): Promise<ProjectItem[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });
  if (error || !data) return [];

  return data.map((row) => {
    const rawFeatures = Array.isArray(row.features) ? (row.features as string[]) : [];
    const marker = rawFeatures.find((f) => typeof f === 'string' && f.startsWith(STATIC_MARKER_PREFIX));
    return {
      id: String(row.id),
      title: String(row.title),
      category: String(row.category),
      status: String(row.status),
      shortDescription: String(row.short_description),
      fullDescription: String(row.full_description),
      features: rawFeatures.filter((f) => typeof f === 'string' && !f.startsWith(STATIC_MARKER_PREFIX)),
      techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
      thumbnailUrl: String(row.thumbnail_url),
      liveUrl: row.live_url ? String(row.live_url) : undefined,
      repoUrl: row.repo_url ? String(row.repo_url) : undefined,
      year: String(row.year),
      isFeatured: Boolean(row.is_featured),
      replacedStaticId: marker ? marker.slice(STATIC_MARKER_PREFIX.length) : undefined,
    };
  });
}

export async function createDynamicProject(input: CreateProjectInput): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('portfolio_projects').insert({
    title: input.title,
    category: input.category,
    status: input.status,
    short_description: input.shortDescription,
    full_description: input.fullDescription,
    features: encodeFeaturesWithStaticMarker(input.features, input.replacedStaticId),
    tech_stack: input.techStack,
    thumbnail_url: input.thumbnailUrl,
    live_url: input.liveUrl || null,
    repo_url: input.repoUrl || null,
    year: input.year,
    is_featured: Boolean(input.isFeatured),
  });
  if (error) throw new Error(error.message || 'Gagal menambah proyek.');
}

export async function updateDynamicProject(id: string, input: CreateProjectInput): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client
    .from('portfolio_projects')
    .update({
      title: input.title,
      category: input.category,
      status: input.status,
      short_description: input.shortDescription,
      full_description: input.fullDescription,
      features: encodeFeaturesWithStaticMarker(input.features, input.replacedStaticId),
      tech_stack: input.techStack,
      thumbnail_url: input.thumbnailUrl,
      live_url: input.liveUrl || null,
      repo_url: input.repoUrl || null,
      year: input.year,
      is_featured: Boolean(input.isFeatured),
    })
    .eq('id', id);
  if (error) throw new Error(error.message || 'Gagal memperbarui proyek.');
}

export async function deleteDynamicProject(id: string): Promise<void> {
  const client = requireAdminClient();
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
  const client = requireAdminClient();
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

export async function updateDynamicCertificate(
  id: string,
  input: CreateCertificateInput
): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client
    .from('portfolio_certificates')
    .update({
      title: input.title,
      issuer: input.issuer,
      certificate_number: input.certificateNumber,
      issue_date: input.issueDate,
      verify_url: input.verifyUrl,
      image_url: input.imageUrl,
      description: input.description,
    })
    .eq('id', id);
  if (error) throw new Error(error.message || 'Gagal memperbarui sertifikat.');
}

export async function deleteDynamicCertificate(id: string): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('portfolio_certificates').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus sertifikat.');
}

export async function fetchContactMessages(): Promise<AdminContactMessage[]> {
  const client = requireAdminClient();
  const { data, error } = await client
    .from('contact_messages')
    .select('id, sender_name, sender_email, message, is_read, created_at')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message || 'Gagal memuat pesan masuk.');
  return (data ?? []).map((row) => ({
    id: String(row.id),
    sender_name: String(row.sender_name),
    sender_email: String(row.sender_email),
    message: String(row.message),
    is_read: Boolean(row.is_read),
    created_at: String(row.created_at),
  }));
}

export async function markContactMessageRead(id: string, isRead: boolean): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('contact_messages').update({ is_read: isRead }).eq('id', id);
  if (error) throw new Error(error.message || 'Gagal memperbarui status pesan.');
}

export async function deleteContactMessage(id: string): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('contact_messages').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus pesan.');
}

export async function deleteVisitorComment(id: string): Promise<void> {
  const client = requireAdminClient();
  const { error } = await client.from('comments').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Gagal menghapus komentar.');
}
