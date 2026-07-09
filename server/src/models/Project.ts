import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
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
  
  // Case Study specific fields
  problemStatement?: string;
  solution?: string;
  keyFeatures?: string[];
  architecture?: string;
  challenges?: string;
  lessonsLearned?: string;
  performance?: string;
  
  isFeatured: boolean;
  status: 'Completed' | 'In Progress' | 'Archived';
  createdAt: Date;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  categories: [{ type: String }],
  technologies: [{ type: String }],
  thumbnailUrl: { type: String, required: true },
  galleryUrls: [{ type: String }],
  videoUrl: { type: String },
  githubUrl: { type: String },
  liveUrl: { type: String },
  caseStudyPdf: { type: String },
  
  problemStatement: { type: String },
  solution: { type: String },
  keyFeatures: [{ type: String }],
  architecture: { type: String },
  challenges: { type: String },
  lessonsLearned: { type: String },
  performance: { type: String },
  
  isFeatured: { type: Boolean, default: false },
  status: { type: String, enum: ['Completed', 'In Progress', 'Archived'], default: 'Completed' },
}, { timestamps: true });

export const Project = mongoose.models.Project || mongoose.model<IProject>('Project', projectSchema);
