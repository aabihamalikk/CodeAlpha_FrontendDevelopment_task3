export interface Skill {
  name: string;
  category: 'Languages' | 'Core CS' | 'Specializations';
  level: number; // 1-100
  iconName: string;
  description: string;
  color: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location?: string;
  period: string;
  type: 'Internship' | 'Leadership';
  skills: string[];
  description: string;
  bulletPoints: string[];
  badgeColor: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'AI / ML' | 'Web Dev' | 'Systems & Networking';
  technologies: string[];
  highlights: string[];
  demoType: 'sudoku' | 'chat' | 'currency' | 'generic';
  githubUrl?: string;
  liveUrl?: string;
}

export interface SudokuCell {
  value: number;
  isInitial: boolean;
  isValid: boolean;
  isHighlighted?: boolean;
}

export type SudokuGrid = number[][];
