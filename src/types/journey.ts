export type SkillCategory = "Programming Languages" | "Frontend" | "Backend" | "AI / ML" | "Artificial Intelligence" | "Computer Vision" | "DevOps" | "Cloud" | "Databases" | "Design" | "Tools" | string;

export interface IHeroSkill {
  id: string;
  name: string;
  category: SkillCategory;
  powerLevel: number; // 0-100
  experienceYears: number;
  description: string;
  technologies?: string[];
  relatedProjects?: string[]; // slugs
  learningStatus?: "Mastered" | "Actively Learning" | "Exploring";
}

export type TimelineCategory = "Education" | "Project" | "Certification" | "Hackathon" | "Experience" | "Future Goal" | string;

export interface ITimelineNode {
  id: string;
  date: string; 
  title: string;
  description: string;
  category: TimelineCategory;
  icon?: string;
  illustration?: string;
  links?: { label: string; url: string }[];
}

export interface IEducation {
  id: string;
  institution: string;
  degree: string;
  timeline: string;
  majorLearning: string;
  highlights: string[];
  illustration?: string;
}

export interface IHackathon {
  id: string;
  event: string;
  theme: string;
  team: string;
  duration: string;
  technologies: string[];
  result?: string;
  lessonsLearned?: string[];
  gallery?: string[];
  illustration?: string;
}

export type CollectorItemType = "Achievement" | "Certification" | "Award" | "Recognition";

export interface ICollectorItem {
  id: string;
  type: CollectorItemType;
  title: string;
  provider: string; 
  issueDate: string;
  credentialId?: string;
  verificationLink?: string;
  description?: string;
  badgeUrl?: string;
}

export interface IFutureVision {
  title: string;
  goals: string[];
  researchInterests: string[];
  dreamProjects?: string[];
  longTermVision?: string;
}
