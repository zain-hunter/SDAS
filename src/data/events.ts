// ============================================================
// EVENTS & DEPARTMENT HIGHLIGHTS
// ADD A NEW EVENT HERE — just append one object. UI updates automatically.
// Set `featured: true` to display prominently; older events auto-archive.
// ============================================================

export type EventCategory = 'Workshop' | 'Seminar' | 'Celebration' | 'Panel' | 'Competition' | 'Conference';

export interface DepartmentEvent {
  id: string;
  title: string;
  date: string;         // display string, e.g. "Fall 2026" or "October 20, 2026"
  category: EventCategory;
  description: string;
  image?: string;       // optional Pexels/stock URL
  featured?: boolean;
}

export const EVENTS: DepartmentEvent[] = [
  {
    id: 'ds-workshop',
    title: 'Data Science & Analytics Workshop',
    date: 'Featured',
    category: 'Workshop',
    image: '/images/Event-datafest.jpeg',
    description:
      'A hands-on workshop introducing students to modern data analytics workflows, from data wrangling to visualization and basic predictive modeling.',
    featured: true,
  },
  {
    id: 'ai-seminar',
    title: 'AI Research Seminar: Deep Learning Frontiers',
    date: 'Featured',
    category: 'Seminar',
    image: '/images/event-1ICRSD.jpeg',
    description:
      'An invited seminar exploring current frontiers in deep learning, with a focus on applications in computer vision and natural language processing.',
    featured: true,
  },
  {
    id: 'stats-day',
    title: 'World Statistics Day Celebration',
    date: 'Upcoming',
    category: 'Celebration',
    image: '/images/event-paknsdi.jpeg',
    description:
      'A department-wide celebration of World Statistics Day featuring student poster presentations, a data visualization contest, and guest talks.',
  },
  {
    id: 'industry-panel',
    title: 'Industry–Academia Panel Discussion',
    date: 'Upcoming',
    category: 'Panel',
    image: '/images/event-1ICRSD.jpeg',
    description:
      'A panel discussion connecting students with industry leaders in data science, analytics, and AI to explore real-world career pathways.',
  },
];
