// ============================================================
// FACULTY & STAFF DIRECTORY
// ADD / EDIT / REMOVE PEOPLE HERE — no need to touch UI components.
// Do NOT invent qualifications, emails, or photos that were not supplied.
// ============================================================

export type PersonCategory = 'Faculty' | 'Staff' | 'Consultant';

export interface Person {
  id: string;
  name: string | null;          // null = name not supplied (shown as configurable placeholder)
  designation: string;
  category: PersonCategory;
  expertise: string[];
  qualification?: string;
  description: string;
  image?: string;               // optional — leave undefined to show monogram avatar
  email?: string;
  linkedin?: string;
}

export const PEOPLE: Person[] = [
  {
    id: 'abdul-moeed-khan',
    name: 'Air Marshal (R) Abdul Moeed Khan HI(M)',
    designation: 'Vice Chancellor of Air University',
    category: 'Faculty',
    expertise: ['University Leadership', 'Academic Administration'],
    description: 'Vice Chancellor of Air University.',
    image: '/images/Abdul moeed.jpg',
  },
  {
    id: 'ammara-cheema',
    name: 'Dr. Ammara Cheema',
    designation: 'Chair, Department of Statistics & Data Analytical Sciences',
    category: 'Faculty',
    expertise: ['Department Leadership', 'Statistics', 'Data Analytical Sciences'],
    description: 'Chair of the Department of Statistics & Data Analytical Sciences.',
    image: '/images/Ammara.jpeg',
  },
  {
    id: 'yasir-ghani',
    name: 'Yasir Ghani',
    designation: 'Graduate Research Coordinator',
    category: 'Faculty',
    qualification: 'MS Applied Mathematics, Institute of Space Technology, Islamabad',
    expertise: ['Graduate Research', 'Academic Research', 'Student Supervision'],
    description:
      'Coordinates graduate research activities while supporting academic research, student supervision, and research development within the department.',
    image: '/images/Yasir Ghani.jpeg',
  },
  {
    id: 'haris',
    name: 'Mr. Haris',
    designation: 'PA to Chair Department',
    category: 'Staff',
    expertise: ['Administration', 'Coordination', 'Scheduling'],
    description:
      'Provides administrative and coordination support to the Chair Department, facilitating departmental communication, documentation, scheduling, and day-to-day office operations.',
    image: '/images/Haris.jpeg',
  },
  {
    id: 'umer',
    name: 'Mr. Umer',
    designation: 'Office Boy',
    category: 'Staff',
    expertise: ['Office Support'],
    description:
      'Provides essential office and departmental support, assisting with day-to-day administrative operations and maintaining an organized working environment.',
    image: '/images/Mr umer.jpeg',
  },
  {
    id: 'aroosa',
    name: 'Ms. Aroosa',
    designation: 'Lab Engineer',
    category: 'Staff',
    expertise: ['Laboratory Operations', 'Computing Resources', 'Practical Learning'],
    description:
      'Supports laboratory operations, technical activities, and practical learning, helping students and faculty effectively utilize departmental computing and analytical resources.',
    image: '/images/Aroosa rehman.jpeg',
  },
  {
    id: 'tauseef-ahmed',
    name: 'Tauseef Ahmed',
    designation: 'Lecturer',
    category: 'Faculty',
    expertise: ['Probability Theory', 'Design of Experiments', 'Econometrics', 'Student Research Supervision'],
    description:
      'A statistics academic with over 20 years of university-level teaching experience. Expertise includes Probability Theory, Design of Experiments, and Econometrics, along with extensive experience in student research supervision.',
    image: '/images/Tauseef Ahmed.jpeg',
  },
];
