// ============================================================
// "WHY SDAS?" — feature cards
// EDIT CARDS HERE
// ============================================================

import type { LucideIcon } from 'lucide-react';
import {
  Sigma, BarChart3, Brain, Network, Search, Briefcase, Cpu, Cloud, Layers, Users,
} from 'lucide-react';

export interface FeatureCard {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const WHY_SDAS: FeatureCard[] = [
  { icon: Sigma, title: 'Statistical Foundation', text: 'A rigorous grounding in probability, inference, and statistical theory that underpins every analytical decision.' },
  { icon: BarChart3, title: 'Advanced Data Analytics', text: 'Modern techniques for extracting meaning from complex, high-dimensional, and real-world datasets.' },
  { icon: Brain, title: 'Machine Learning & AI', text: 'From supervised learning to deep neural architectures — building systems that learn from data.' },
  { icon: Network, title: 'Deep Learning', text: 'Advanced neural network architectures for vision, language, and sequence modeling tasks.' },
  { icon: Search, title: 'Research-Based Learning', text: 'Students engage with active research questions, contributing to publications and conferences.' },
  { icon: Briefcase, title: 'Industry-Relevant Skills', text: 'Curriculum aligned with the tools, workflows, and problems defining the modern data profession.' },
  { icon: Cpu, title: 'Practical Projects', text: 'Hands-on capstone and lab projects that translate theory into deployable, real-world solutions.' },
  { icon: Cloud, title: 'Modern Computing', text: 'GPU-accelerated computing, cloud platforms, and reproducible workflows as part of everyday practice.' },
  { icon: Layers, title: 'Interdisciplinary Education', text: 'Bridging statistics, computer science, and domain knowledge to solve problems that matter.' },
  { icon: Users, title: 'Expert Faculty & Mentorship', text: 'Learn directly from active researchers and practitioners invested in each student’s growth.' },
];

export const SDAS_METHOD = [
  { step: '01', title: 'Understand', text: 'Frame the right question before chasing the answer.' },
  { step: '02', title: 'Analyze', text: 'Explore and reason about data with statistical discipline.' },
  { step: '03', title: 'Model', text: 'Build models that capture structure, not just fit.' },
  { step: '04', title: 'Predict', text: 'Turn models into reliable, validated predictions.' },
  { step: '05', title: 'Automate', text: 'Deploy intelligent pipelines that scale.' },
  { step: '06', title: 'Innovate', text: 'Create new methods, products, and knowledge.' },
];
