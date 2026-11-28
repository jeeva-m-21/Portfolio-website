export type WorkCategory = 'platforms' | 'infrastructure';

export interface WorkItem {
  slug: string;
  title: string;
  category: WorkCategory;
  kind: string;
  year: string;
  summary: string;
  architecture: string;
  metrics: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  github?: string;
  liveUrl?: string;
  venue?: string;
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  contributions: string[];
  technologies: string[];
}

export interface AchievementEntry {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
}
