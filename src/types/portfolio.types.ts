export type PortfolioTab = 'projects' | 'certificates' | 'achievements' | 'tech-stack';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  techStack: string[];
  thumbnailUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  imageUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  year: string;
  description: string;
  imageUrl: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend & Database' | 'Networking & Infra' | 'Tools';
  iconName: string;
}
