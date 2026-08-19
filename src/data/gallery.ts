// ============================================================
// GALLERY — Life at SDAS
// ADD / EDIT GALLERY IMAGES HERE — just append an object.
// ============================================================

export type GalleryCategory =
  | 'Events' | 'Seminars' | 'Workshops' | 'Students'
  | 'Faculty' | 'Laboratories' | 'Research' | 'Campus';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  span?: boolean; // wide tile
}

export const GALLERY: GalleryItem[] = [
  { id: 'g1', src: '/images/event-1ICRSD.jpeg', title: 'ICRSD Community Gathering', caption: 'Students and faculty celebrating achievement at Air University.', category: 'Events', span: true },
  { id: 'g2', src: '/images/Event-datafest.jpeg', title: 'DataFest 2025', caption: 'Department representatives engaging with the DataFest exhibition.', category: 'Workshops' },
  { id: 'g3', src: '/images/event-paknsdi.jpeg', title: 'PAKNSDI Event', caption: 'Students representing the department at the PAKNSDI event.', category: 'Seminars', span: true },
];

export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All', 'Events', 'Seminars', 'Workshops', 'Students', 'Faculty', 'Laboratories', 'Research', 'Campus',
];
