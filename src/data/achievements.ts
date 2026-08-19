// ============================================================
// DEPARTMENT STATISTICS / HIGHLIGHTS
// Do NOT invent numerical values. Use editable placeholders.
// Values shown as string display; counters animate to the numeric part.
// ============================================================

import type { LucideIcon } from 'lucide-react';
import { GraduationCap, FlaskConical, BookOpen, Users, FolderKanban, Building2 } from 'lucide-react';

export interface StatItem {
  icon: LucideIcon;
  label: string;
  value: number;      // numeric value for counter animation
  suffix?: string;
  description: string;
}

export const STATS: StatItem[] = [
  { icon: GraduationCap, label: 'Academic Programs', value: 3, description: 'BS, MS & PhD' },
  { icon: FlaskConical, label: 'Research Areas', value: 16, description: 'Foundations to applied AI' },
  { icon: BookOpen, label: 'Specialized Courses', value: 40, suffix: '+', description: 'Across 7 levels' },
  { icon: Users, label: 'Faculty & Staff', value: 6, description: 'Growing directory' },
  { icon: FolderKanban, label: 'Student Projects', value: 0, description: 'Updated as data becomes available' },
  { icon: Building2, label: 'Industry Applications', value: 0, description: 'Updated as data becomes available' },
];
