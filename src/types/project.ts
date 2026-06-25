export interface IGitHubMetrics {
  stars: number;
  forks: number;
  commits: number;
  languages: string[];
  license: string;
}

export interface IProjectStory {
  origin: string;
  conflict: string;
  development: string;
  resolution: string;
  future: string;
}

export interface IProject {
  id: string; 
  slug: string;
  issueNumber: string; 
  title: string;
  subtitle: string;
  categories: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  version: string;
  readingTimeMinutes: number;
  coverImage: string; 
  galleryImages: string[];
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  description: string;
  story: IProjectStory;
  architecture: string;
  challenges: string[];
  solutions: string[];
  githubMetrics: IGitHubMetrics;
  createdAt: string; 
  featured?: boolean;
}
