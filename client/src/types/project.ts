export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  categories: string[];
  technologies: string[];
  thumbnailUrl: string;
  galleryUrls: string[];
  videoUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyPdf?: string;
  
  problemStatement?: string;
  solution?: string;
  keyFeatures?: string[];
  architecture?: string;
  challenges?: string;
  lessonsLearned?: string;
  performance?: string;
  
  isFeatured: boolean;
  status: 'Completed' | 'In Progress' | 'Archived';
  createdAt: string;
}
