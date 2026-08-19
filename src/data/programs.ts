// ============================================================
// PROGRAMS — BS, MS, PhD
// EDIT PROGRAM DETAILS HERE
// ============================================================

export interface Program {
  id: string;
  degree: string;   // BS / MS / PhD
  name: string;     // Bachelor of Science ...
  short: string;
  level: 'Undergraduate' | 'Graduate' | 'Doctorate';
  duration: string;
  focus: string;
  description: string;
  highlights: string[];
  journey: string[]; // progression steps within the program
}

export const PROGRAMS: Program[] = [
  {
    id: 'bs',
    degree: 'BS',
    name: 'Bachelor of Science',
    short: 'BS',
    level: 'Undergraduate',
    duration: '4 Years',
    focus: 'Statistics + Data Analytics + Data Science + AI + Computing',
    description:
      'A four-year undergraduate program building strong foundations in statistics, programming, and machine learning — culminating in applied data projects and a capstone.',
    highlights: ['Statistical Foundations', 'Data Analytics', 'Machine Learning', 'Artificial Intelligence', 'Practical Projects', 'Capstone'],
    journey: ['Foundation', 'Analytics', 'ML', 'AI', 'Applications'],
  },
  {
    id: 'ms',
    degree: 'MS',
    name: 'Master of Science',
    short: 'MS',
    level: 'Graduate',
    duration: '2 Years',
    focus: 'Advanced analytics, statistical modeling, research, machine learning and specialized data science.',
    description:
      'A graduate program for students seeking advanced expertise in data analytics, statistical modeling, and intelligent systems, with a research thesis component.',
    highlights: ['Advanced Statistical Modeling', 'Machine Learning', 'Specialized Analytics', 'Research Thesis', 'Deep Learning', 'Big Data Systems'],
    journey: ['Advanced Analytics', 'Specialization', 'Research'],
  },
  {
    id: 'phd',
    degree: 'PhD',
    name: 'Doctor of Philosophy',
    short: 'PhD',
    level: 'Doctorate',
    duration: '3–5 Years',
    focus: 'Advanced research, statistical sciences, data science, analytics, AI and interdisciplinary research.',
    description:
      'A research-intensive doctoral program spanning statistics, data science, analytics, and artificial intelligence — producing researchers who advance both theory and interdisciplinary application.',
    highlights: ['Original Research', 'Interdisciplinary Focus', 'Dissertation', 'Conference Publications', 'Innovation', 'Knowledge Creation'],
    journey: ['Original Research', 'Innovation', 'Knowledge Creation'],
  },
];
