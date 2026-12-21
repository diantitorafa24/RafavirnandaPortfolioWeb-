import type { TechStackItem } from './portfolio.types';

export interface SiteSettings {
  id: string;
  hero_avatar_url: string | null;
  about_avatar_url: string | null;
  short_name: string | null;
  hero_bio: string | null;
  who_am_i: string | null;
  my_approach: string | null;
  status_text: string | null;
  cv_url: string | null;
  updated_at?: string;
}

export interface AdminContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface AdminMediaFile {
  name: string;
  path: string;
  publicUrl: string;
  createdAt: string;
}

export interface CreateProjectInput {
  title: string;
  category: string;
  status: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  techStack: string[];
  thumbnailUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
  isFeatured?: boolean;
  replacedStaticId?: string;
}

export interface CreateCertificateInput {
  title: string;
  issuer: string;
  certificateNumber: string;
  issueDate: string;
  verifyUrl: string;
  imageUrl: string;
  description: string;
}

export interface DynamicExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  skills: string[];
  replacedStaticId?: string;
}

export type CreateExperienceInput = Omit<DynamicExperienceItem, 'id'>;

export type CreateSkillInput = Omit<TechStackItem, 'id'>;

export interface SiteVisitLog {
  id: string;
  page_path: string;
  referrer: string;
  device_type: string;
  browser: string;
  screen_size: string;
  visited_at: string;
}

export interface DailyVisitPoint {
  dateLabel: string;
  count: number;
}

export interface ReferrerStat {
  source: string;
  count: number;
}

export interface DashboardSummary {
  totalVisits: number;
  todayVisits: number;
  last7DaysVisits: number;
  mobileVisits: number;
  desktopVisits: number;
  messagesCount: number;
  unreadMessagesCount: number;
  commentsCount: number;
  dynamicProjectsCount: number;
  dynamicCertificatesCount: number;
  dailySeries: DailyVisitPoint[];
  topReferrers: ReferrerStat[];
  recentVisits: SiteVisitLog[];
}
