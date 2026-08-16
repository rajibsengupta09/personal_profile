export type ThemeMode = 'light' | 'dark';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  deliverables: string[];
}

export interface TechCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
  accentColor: string;
}

export interface ExperienceRole {
  id: string;
  company: string;
  role: string;
  period: string;
  duration?: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  badge: string;
  problemSolved: string;
  solutionArchitecture: string[];
  workflowSteps: { step: string; detail: string }[];
  keyOutcomes: string[];
  technologies: string[];
}

export interface WhyWorkWithMePoint {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  keyPillars: string[];
}

export interface ConsultingOffering {
  id: string;
  title: string;
  category: 'AI & Automation' | 'Web & Digital' | 'Enterprise & Process';
  description: string;
  badge?: string;
}
