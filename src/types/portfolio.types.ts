export interface ProjectItem {
  id: string;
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

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Networking & Infrastructure' | 'Web Development' | 'Automation & Tools';
  iconName: string;
  replacedStaticId?: string;
}
