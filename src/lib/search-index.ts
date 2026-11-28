import { workItems, experiences } from '@/lib/projects';

export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Navigation' | 'Platforms' | 'Infrastructure' | 'Experience';
  href: string;
}

export function buildSearchIndex(): SearchItem[] {
  const navItems: SearchItem[] = [
    { id: 'nav-home', title: 'Home', subtitle: 'Overview & two-door entry', category: 'Navigation', href: '/' },
    { id: 'nav-projects', title: 'Projects', subtitle: '6 selected engineering builds', category: 'Navigation', href: '/projects' },
    { id: 'nav-experience', title: 'Experience', subtitle: 'Zevaras, IISc Bangalore, HCLTech', category: 'Navigation', href: '/experience' },
    { id: 'nav-about', title: 'About', subtitle: 'Engineering practice & capabilities', category: 'Navigation', href: '/about' },
    { id: 'nav-contact', title: 'Contact', subtitle: 'Email, GitHub, LinkedIn, Resume', category: 'Navigation', href: '/contact' },
  ];

  const workSearch: SearchItem[] = workItems.map((item) => ({
    id: `work-${item.slug}`,
    title: item.title,
    subtitle: `${item.kind} · ${item.year}`,
    category: item.category === 'platforms' ? 'Platforms' : 'Infrastructure',
    href: `/projects#${item.slug}`,
  }));

  const expSearch: SearchItem[] = experiences.map((exp) => ({
    id: `exp-${exp.organization.toLowerCase().replace(/\s+/g, '-')}`,
    title: exp.organization,
    subtitle: `${exp.role} (${exp.startDate} – ${exp.endDate})`,
    category: 'Experience',
    href: '/experience',
  }));

  return [...navItems, ...workSearch, ...expSearch];
}
