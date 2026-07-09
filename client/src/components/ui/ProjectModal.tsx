"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, FileText, ChevronRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import { Project } from '@/types/project';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Heading } from '@/components/ui/Heading';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-charcoal-elevated rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-charcoal-elevated/50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-charcoal/50 text-ivory hover:bg-copper hover:text-ivory transition-colors backdrop-blur-sm"
            >
              <X size={24} />
            </button>

            {/* Scrollable Container */}
            <div className="overflow-y-auto custom-scrollbar flex-grow">
              
              {/* Hero Image/Video */}
              <div className="relative w-full h-[40vh] sm:h-[50vh] bg-charcoal">
                {project.videoUrl ? (
                  <video 
                    src={project.videoUrl} 
                    autoPlay 
                    loop 
                    muted 
                    className="w-full h-full object-cover opacity-80"
                  />
                ) : (
                  <img 
                    src={project.thumbnailUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover opacity-80"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-elevated via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 md:p-12 -mt-20 relative z-10">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {project.categories.map(cat => (
                    <Badge key={cat} variant="copper">{cat}</Badge>
                  ))}
                  <Badge variant={project.status === 'Completed' ? 'default' : 'outline'}>
                    {project.status}
                  </Badge>
                </div>

                <Heading as="h2" size="xl" className="mb-4">{project.title}</Heading>
                <p className="text-lg md:text-xl text-slate max-w-3xl mb-8 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-4 mb-12 border-b border-charcoal pb-8">
                  {project.githubUrl && (
                    <Button variant="outline" onClick={() => window.open(project.githubUrl, '_blank')}>
                      <GithubIcon className="mr-2 h-4 w-4" /> View Source
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button onClick={() => window.open(project.liveUrl, '_blank')}>
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </Button>
                  )}
                  {project.caseStudyPdf && (
                    <Button variant="ghost" onClick={() => window.open(project.caseStudyPdf, '_blank')}>
                      <FileText className="mr-2 h-4 w-4" /> Download Case Study
                    </Button>
                  )}
                </div>

                {/* Case Study Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-12">
                    
                    {project.problemStatement && (
                      <section>
                        <h3 className="text-2xl font-heading font-semibold text-ivory mb-4 flex items-center">
                          <ChevronRight className="text-copper mr-2" /> The Problem
                        </h3>
                        <p className="text-slate leading-relaxed">{project.problemStatement}</p>
                      </section>
                    )}

                    {project.solution && (
                      <section>
                        <h3 className="text-2xl font-heading font-semibold text-ivory mb-4 flex items-center">
                          <ChevronRight className="text-copper mr-2" /> The Solution
                        </h3>
                        <p className="text-slate leading-relaxed">{project.solution}</p>
                      </section>
                    )}

                    {project.architecture && (
                      <section>
                        <h3 className="text-2xl font-heading font-semibold text-ivory mb-4 flex items-center">
                          <ChevronRight className="text-copper mr-2" /> Architecture
                        </h3>
                        <p className="text-slate leading-relaxed">{project.architecture}</p>
                      </section>
                    )}

                    {/* Gallery */}
                    {project.galleryUrls && project.galleryUrls.length > 0 && (
                      <section>
                        <h3 className="text-2xl font-heading font-semibold text-ivory mb-6 flex items-center">
                          <ChevronRight className="text-copper mr-2" /> Gallery
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {project.galleryUrls.map((url, idx) => (
                            <img 
                              key={idx} 
                              src={url} 
                              alt={`${project.title} screenshot ${idx + 1}`} 
                              className="w-full rounded-xl border border-charcoal opacity-80 hover:opacity-100 transition-opacity"
                            />
                          ))}
                        </div>
                      </section>
                    )}

                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-8">
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="bg-charcoal p-6 rounded-xl border border-charcoal-elevated/50">
                        <h4 className="text-lg font-heading font-semibold text-ivory mb-4">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map(tech => (
                            <Badge key={tech} variant="outline" className="bg-charcoal-elevated/50">{tech}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.keyFeatures && project.keyFeatures.length > 0 && (
                      <div>
                        <h4 className="text-lg font-heading font-semibold text-ivory mb-4">Key Features</h4>
                        <ul className="space-y-3">
                          {project.keyFeatures.map((feature, idx) => (
                            <li key={idx} className="flex items-start text-sm text-slate">
                              <div className="w-1.5 h-1.5 rounded-full bg-copper mt-1.5 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.challenges && (
                      <div>
                        <h4 className="text-lg font-heading font-semibold text-ivory mb-4">Challenges</h4>
                        <p className="text-sm text-slate leading-relaxed">{project.challenges}</p>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
