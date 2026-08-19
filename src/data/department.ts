// ============================================================
// DEPARTMENT — core identity, contact, social, navigation
// EDIT DEPARTMENT-WIDE INFO HERE
// ============================================================

export const DEPARTMENT = {
  name: 'Department of Statistics & Data Analytical Sciences',
  shortName: 'SDAS',
  university: 'Air University',
  campus: 'E-9 Campus, Islamabad, Pakistan',
  tagline: 'Where Statistical Intelligence Meets Data, Computing & Artificial Intelligence',
  subtitle: 'Transforming data into knowledge, knowledge into insight, and insight into intelligent decisions.',
  established: 'Air University — E-9 Campus, Islamabad',
} as const;

export const CONTACT = {
  // EDIT CONTACT INFO HERE
  phone: '0331-9574233',
  phoneIntl: '+923319574233',
  email: 'ammara.cheema@au.edu.pk',
  address: 'Air University, E-9 Campus, Islamabad, Pakistan',
  // EDIT SOCIAL LINKS HERE — do not alter supplied URLs
  social: {
    instagram: 'https://www.instagram.com/sdas.airuniversity',
    linkedin: 'https://www.linkedin.com/company/sdas-air-university',
    facebook: 'https://www.facebook.com/sdas.airuniversity',
  },
  admissionsPortal: 'https://www.au.edu.pk/admissions',
} as const;

export const WHATSAPP_NUMBER = '923319574233'; // Pakistan intl format for wa.me link

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Academic Journey', href: '#journey' },
  { label: 'Research', href: '#research' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
] as const;

// Admission status — change to "open" when admissions open. UI updates automatically.
export const ADMISSION_STATUS: 'open' | 'closed' = 'closed';
