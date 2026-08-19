// ============================================================
// CURRICULUM JOURNEY — 7 levels
// EDIT COURSES / TOPICS PER LEVEL HERE
// ============================================================

import type { LucideIcon } from 'lucide-react';
import {
  Sigma, BarChart3, Brain, Network, Database, Activity, Sparkles,
} from 'lucide-react';

export interface JourneyLevel {
  level: string;       // "01" .. "07"
  icon: LucideIcon;
  title: string;
  subtitle: string;
  topics: string[];
}

export const JOURNEY_LEVELS: JourneyLevel[] = [
  {
    level: '01',
    icon: Sigma,
    title: 'Statistical Foundations',
    subtitle: 'The mathematical bedrock',
    topics: ['Introduction to Statistics', 'Probability Theory', 'Sampling & Sampling Distributions', 'Estimation Theory', 'Hypothesis Testing', 'Statistical Tools & Programming', 'Statistical Modeling'],
  },
  {
    level: '02',
    icon: BarChart3,
    title: 'Data & Analytics',
    subtitle: 'Turning data into insight',
    topics: ['Foundations of Data Analytics', 'Exploratory Data Analytics', 'Data Visualization', 'Data Warehousing', 'Predictive Analytics', 'Statistical Modeling', 'Business & Data Analytics'],
  },
  {
    level: '03',
    icon: Brain,
    title: 'Machine Learning',
    subtitle: 'Systems that learn',
    topics: ['Fundamentals of Artificial Intelligence', 'Machine Learning', 'Data Mining', 'Predictive Analytics', 'Bayesian Inference', 'Advanced Statistical Learning'],
  },
  {
    level: '04',
    icon: Network,
    title: 'Deep Learning & AI',
    subtitle: 'Neural architectures',
    topics: ['Deep Learning', 'Natural Language Processing', 'Digital Image Processing', 'Computer Vision', 'Reinforcement Learning', 'Text Mining'],
  },
  {
    level: '05',
    icon: Database,
    title: 'Advanced Data Systems',
    subtitle: 'Scale & infrastructure',
    topics: ['Cloud Computing for Data Science', 'Platforms & Architecture for Data Analytics', 'Parallel & Distributed Computing', 'Software Engineering for Data Science', 'Virtual Systems & Services'],
  },
  {
    level: '06',
    icon: Activity,
    title: 'Specialized Analytics',
    subtitle: 'Domain applications',
    topics: ['Econometrics', 'Biostatistics', 'Financial Analytics', 'Environmental Statistics', 'Climate Analytics using GIS', 'Medical Studies', 'Clinical Trials', 'Pharmaceutical Statistics', 'High Dimensional Statistics', 'Functional Data Analysis', 'Categorical Data Analytics', 'Optimization & Decision Analytics', 'Time Series Analytics'],
  },
  {
    level: '07',
    icon: Sparkles,
    title: 'Research & Real-World Application',
    subtitle: 'Innovation & impact',
    topics: ['Research', 'Projects', 'Industry Problems', 'Intelligent Solutions', 'Innovation'],
  },
];
