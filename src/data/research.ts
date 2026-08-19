// ============================================================
// RESEARCH AREAS
// EDIT RESEARCH TOPICS HERE
// ============================================================

import type { LucideIcon } from 'lucide-react';
import {
  Sigma, Brain, Bot, Network, LineChart, Database, Banknote, Stethoscope,
  Leaf, MapPin, Target, GitBranch, Microscope, Boxes, Globe, BarChart3,
} from 'lucide-react';

export type ResearchGroup = 'Foundations' | 'Intelligence' | 'Applied';

export interface ResearchArea {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
  group: ResearchGroup;
}

export const RESEARCH_AREAS: ResearchArea[] = [
  { id: 'stat-modeling', icon: Sigma, title: 'Statistical Modeling', text: 'Developing and applying statistical models for inference, prediction, and understanding complex data structures.', group: 'Foundations' },
  { id: 'ml', icon: Brain, title: 'Machine Learning', text: 'Designing algorithms that learn from data — from supervised and unsupervised learning to ensemble methods.', group: 'Intelligence' },
  { id: 'ai', icon: Bot, title: 'Artificial Intelligence', text: 'Building intelligent systems that reason, decide, and act — from knowledge representation to cognitive architectures.', group: 'Intelligence' },
  { id: 'deep-learning', icon: Network, title: 'Deep Learning', text: 'Exploring neural architectures for vision, language, speech, and sequence modeling.', group: 'Intelligence' },
  { id: 'nlp', icon: Globe, title: 'Natural Language Processing', text: 'Teaching machines to read, understand, and generate human language at scale.', group: 'Intelligence' },
  { id: 'cv', icon: Microscope, title: 'Computer Vision', text: 'Enabling machines to interpret and act on visual data — from detection to segmentation.', group: 'Intelligence' },
  { id: 'data-analytics', icon: LineChart, title: 'Data Analytics', text: 'Transforming raw data into insight through exploratory, predictive, and prescriptive analytics.', group: 'Applied' },
  { id: 'big-data', icon: Database, title: 'Big Data', text: 'Handling and extracting value from large-scale, high-velocity, and heterogeneous data ecosystems.', group: 'Foundations' },
  { id: 'econometrics', icon: Banknote, title: 'Econometrics', text: 'Applying statistical methods to economic data — testing hypotheses, forecasting, and informing policy.', group: 'Applied' },
  { id: 'biostatistics', icon: Stethoscope, title: 'Biostatistics', text: 'Advancing statistical methods for medical studies, clinical trials, and public health research.', group: 'Applied' },
  { id: 'climate', icon: Leaf, title: 'Climate & Environmental Analytics', text: 'Analyzing environmental and climate data to support evidence-based sustainability and policy decisions.', group: 'Applied' },
  { id: 'gis', icon: MapPin, title: 'GIS & Spatial Analytics', text: 'Leveraging geographic information systems and spatial statistics for location-based intelligence.', group: 'Applied' },
  { id: 'financial', icon: Target, title: 'Financial Analytics', text: 'Quantitative methods for financial markets — risk modeling, portfolio optimization, and algorithmic trading.', group: 'Applied' },
  { id: 'optimization', icon: GitBranch, title: 'Optimization', text: 'Developing mathematical and computational methods for optimal decision-making under constraints.', group: 'Foundations' },
  { id: 'decision', icon: Boxes, title: 'Decision Analytics', text: 'Supporting complex decisions with data-driven models, simulation, and intelligent decision support systems.', group: 'Applied' },
  { id: 'comp-stat', icon: BarChart3, title: 'Computational Statistics', text: 'Scalable algorithms, simulation, and numerical methods powering modern statistical practice.', group: 'Foundations' },
];

export const RESEARCH_FILTERS: ('All' | ResearchGroup)[] = ['All', 'Foundations', 'Intelligence', 'Applied'];
