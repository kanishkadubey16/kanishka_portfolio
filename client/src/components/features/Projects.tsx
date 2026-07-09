"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Section } from '@/components/layout/Section';
import { Heading } from '@/components/ui/Heading';
import { AnimationWrapper } from '@/components/ui/AnimationWrapper';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Search, ExternalLink, ArrowRight } from 'lucide-react';
import { Project } from '@/types/project';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { motion, AnimatePresence } from 'framer-motion';
import { useMascot } from '@/context/MascotContext';

const CATEGORIES = ["All", "Full Stack", "Artificial Intelligence", "Machine Learning", "Data Analytics", "Backend", "APIs"];

// Mock data to demonstrate the UI until MongoDB is populated
const MOCK_PROJECTS: Project[] = [
  {
    _id: "1",
    title: "AskVerse AI",
    slug: "askverse-ai",
    description: "An AI-powered intelligent document learning and Q&A platform.",
    categories: ["Artificial Intelligence", "Machine Learning", "Backend"],
    technologies: ["Python", "Streamlit", "RAG Pipeline", "FAISS", "Hugging Face", "REST API"],
    thumbnailUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1000",
    galleryUrls: [],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    problemStatement: "Users needed a way to extract context-aware answers from complex PDF documents instantly.",
    solution: "Developed an AI-powered document platform with a RAG pipeline utilizing FAISS vector search and transformer embeddings.",
    keyFeatures: ["Natural language queries on PDFs", "Real-time structured lesson generation", "Seamless document interaction"],
    isFeatured: true,
    status: "Completed",
    createdAt: new Date("2026-04-01").toISOString()
  },
  {
    _id: "2",
    title: "FinSight",
    slug: "finsight",
    description: "Personal finance simulator and advisor powered by LLMs.",
    categories: ["Full Stack", "Artificial Intelligence"],
    technologies: ["Node.js", "Express.js", "MongoDB", "React", "OpenAI API"],
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    galleryUrls: [],
    problemStatement: "Individuals lacked personalized, AI-driven financial insights based on their real spending habits.",
    solution: "Built a full-stack finance platform using OpenAI LLMs for intelligent budgeting recommendations.",
    keyFeatures: ["Real-time income/expense tracking", "AI-driven financial insights", "What-if scenario analysis"],
    isFeatured: true,
    status: "Completed",
    createdAt: new Date("2026-04-01").toISOString()
  },
  {
    _id: "3",
    title: "QuickShow",
    slug: "quickshow",
    description: "Full-stack Marvel Movie Web Application.",
    categories: ["Full Stack", "APIs"],
    technologies: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "TMDB API"],
    thumbnailUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=1000",
    galleryUrls: [],
    problemStatement: "Movie enthusiasts needed a highly interactive platform to discover, track, and book Marvel movies.",
    solution: "Integrated the TMDB API to build a comprehensive, responsive movie platform with user authentication and watchlists.",
    keyFeatures: ["Dynamic search and filtering", "Personalized watchlists", "Movie booking simulation"],
    isFeatured: false,
    status: "Completed",
    createdAt: new Date("2026-01-01").toISOString()
  }
];

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { triggerAnimation } = useMascot();

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    triggerAnimation('celebrate', 2000);
  };

  useEffect(() => {
    // Fetch projects from Express API
    const fetchProjects = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/projects');
        const data = await res.json();
        // If API returns empty (no data yet), use mock data to demonstrate UI
        if (data.length === 0) {
          setProjects(MOCK_PROJECTS);
        } else {
          setProjects(data);
        }
      } catch (error) {
        console.error("Error fetching projects:", error);
        setProjects(MOCK_PROJECTS); // Fallback on error
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = activeCategory === "All" || project.categories.includes(activeCategory);
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            project.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  const featuredProjects = useMemo(() => filteredProjects.filter(p => p.isFeatured), [filteredProjects]);
  const standardProjects = useMemo(() => filteredProjects.filter(p => !p.isFeatured), [filteredProjects]);

  return (
    <Section id="work" className="bg-charcoal">
      <AnimationWrapper animation="fade" className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-copper" />
          <span className="text-copper font-medium tracking-widest uppercase text-sm">Selected Works</span>
        </div>
        <Heading as="h2" size="xl" className="mb-8">
          Featured Engineering.
        </Heading>

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row justify-between gap-6 items-start lg:items-center">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? 'bg-copper text-ivory' 
                    : 'bg-charcoal-elevated/50 text-slate hover:bg-charcoal-elevated hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="w-full lg:w-72">
            <Input 
              placeholder="Search projects or tech..." 
              icon={<Search size={18} />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </AnimationWrapper>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 rounded-full border-2 border-copper border-t-transparent animate-spin" />
        </div>
      ) : (
        <div className="space-y-20">
          {/* Featured Projects Layout */}
          {featuredProjects.length > 0 && (
            <div className="space-y-12">
              {featuredProjects.map((project, idx) => (
                <AnimationWrapper key={project._id} animation="slideUp" delay={idx * 0.1}>
                  <div 
                    className="group flex flex-col lg:flex-row gap-8 lg:gap-12 items-center cursor-pointer"
                    onClick={() => handleProjectClick(project)}
                  >
                    {/* Image side */}
                    <div className="w-full lg:w-3/5 overflow-hidden rounded-2xl border border-charcoal-elevated relative bg-charcoal-elevated">
                      <div className="absolute inset-0 bg-copper/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                      <img 
                        src={project.thumbnailUrl} 
                        alt={project.title}
                        className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <Badge variant="copper" className="absolute top-4 left-4 z-20 backdrop-blur-md">
                        Featured Case Study
                      </Badge>
                    </div>

                    {/* Content side */}
                    <div className="w-full lg:w-2/5 flex flex-col justify-center">
                      <div className="flex gap-2 mb-4">
                        {project.categories.slice(0, 2).map(cat => (
                          <span key={cat} className="text-xs font-bold uppercase tracking-widest text-slate">
                            {cat}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-heading font-bold text-ivory mb-4 group-hover:text-copper transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate text-lg mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.slice(0, 4).map(tech => (
                          <Badge key={tech} variant="outline" className="bg-charcoal-elevated/30">{tech}</Badge>
                        ))}
                        {project.technologies.length > 4 && (
                          <Badge variant="outline" className="bg-charcoal-elevated/30">+{project.technologies.length - 4}</Badge>
                        )}
                      </div>
                      <Button variant="outline" className="w-fit group-hover:bg-copper group-hover:border-copper group-hover:text-ivory transition-all">
                        Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </AnimationWrapper>
              ))}
            </div>
          )}

          {/* Standard Projects Grid */}
          {standardProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {standardProjects.map((project, idx) => (
                <AnimationWrapper key={project._id} animation="slideUp" delay={idx * 0.1}>
                  <Card 
                    className="group h-full flex flex-col cursor-pointer overflow-hidden border-charcoal-elevated/50 hover:border-copper/30 hover:-translate-y-2 transition-all duration-300"
                    onClick={() => handleProjectClick(project)}
                  >
                    <div className="w-full h-48 overflow-hidden relative bg-charcoal-elevated">
                      <img 
                        src={project.thumbnailUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h4 className="text-xl font-heading font-bold text-ivory mb-2 group-hover:text-copper transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-sm text-slate mb-4 line-clamp-3 flex-grow">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.technologies.slice(0, 3).map(tech => (
                          <span key={tech} className="text-xs text-slate bg-charcoal rounded-md px-2 py-1">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                </AnimationWrapper>
              ))}
            </div>
          )}

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 border border-charcoal-elevated/50 rounded-2xl bg-charcoal-elevated/10">
              <p className="text-slate text-lg">No projects found matching your criteria.</p>
              <Button variant="outline" className="mt-4" onClick={() => {setActiveCategory("All"); setSearchQuery("");}}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Project Detail Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </Section>
  );
}
