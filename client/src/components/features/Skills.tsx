"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '@/components/layout/Section';
import { Heading } from '@/components/ui/Heading';
import { AnimationWrapper } from '@/components/ui/AnimationWrapper';
import { Input } from '@/components/ui/Input';
import { Search, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

// Temporary Data Structure (will be moved to MongoDB later)
const skillCategories = [
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    description: "Architecting intelligent systems and predictive models.",
    skills: [
      { name: "TensorFlow", icon: "tensorflow", desc: "Building and training deep neural networks.", useCase: "Computer Vision, NLP" },
      { name: "PyTorch", icon: "pytorch", desc: "Dynamic computational graphs for research.", useCase: "Generative AI, Model Training" },
      { name: "Scikit-Learn", icon: "scikitlearn", desc: "Classical machine learning algorithms.", useCase: "Classification, Regression" },
    ]
  },
  {
    id: "backend",
    name: "Backend Development",
    description: "Building resilient, scalable server-side architectures.",
    skills: [
      { name: "Node.js", icon: "nodejs", desc: "Event-driven, non-blocking I/O for scalable APIs.", useCase: "Microservices, Real-time Apps" },
      { name: "Python", icon: "python", desc: "Versatile language for backend and data processing.", useCase: "Data Pipelines, AI APIs" },
      { name: "Express", icon: "express", desc: "Fast, unopinionated web framework for Node.", useCase: "REST APIs, Middleware" },
      { name: "Go", icon: "go", desc: "Highly concurrent, compiled language.", useCase: "High-performance services" },
    ]
  },
  {
    id: "frontend",
    name: "Frontend Development",
    description: "Crafting pixel-perfect, highly interactive user interfaces.",
    skills: [
      { name: "React", icon: "react", desc: "Component-based UI library.", useCase: "SPA, Complex Dashboards" },
      { name: "Next.js", icon: "nextjs", desc: "React framework for production.", useCase: "SSR, SSG, SEO-optimized sites" },
      { name: "TypeScript", icon: "typescript", desc: "Strongly typed JavaScript.", useCase: "Large-scale application safety" },
      { name: "Tailwind CSS", icon: "tailwindcss", desc: "Utility-first CSS framework.", useCase: "Rapid, consistent styling" },
    ]
  },
  {
    id: "databases",
    name: "Databases & Storage",
    description: "Designing efficient schemas and managing data scale.",
    skills: [
      { name: "MongoDB", icon: "mongodb", desc: "NoSQL document database.", useCase: "Flexible schema, high volume data" },
      { name: "PostgreSQL", icon: "postgresql", desc: "Advanced open-source relational DB.", useCase: "Complex queries, ACID transactions" },
      { name: "Redis", icon: "redis", desc: "In-memory data structure store.", useCase: "Caching, Message Queues" },
    ]
  },
  {
    id: "cloud-devops",
    name: "Cloud & Deployment",
    description: "Deploying and maintaining cloud infrastructure.",
    skills: [
      { name: "Docker", icon: "docker", desc: "Containerization platform.", useCase: "Environment consistency" },
      { name: "AWS", icon: "amazonwebservices", desc: "Comprehensive cloud platform.", useCase: "EC2, S3, Lambda, Serverless" },
      { name: "Linux", icon: "linux", desc: "Open-source OS.", useCase: "Server administration, scripting" },
    ]
  }
];

export default function Skills() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(
    // Expand first two by default
    skillCategories.reduce((acc, cat, idx) => ({ ...acc, [cat.id]: idx < 2 }), {})
  );

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredCategories = useMemo(() => {
    if (!searchQuery) return skillCategories;
    
    const query = searchQuery.toLowerCase();
    return skillCategories.map(cat => ({
      ...cat,
      skills: cat.skills.filter(skill => 
        skill.name.toLowerCase().includes(query) || 
        skill.desc.toLowerCase().includes(query) ||
        skill.useCase.toLowerCase().includes(query)
      )
    })).filter(cat => cat.skills.length > 0 || cat.name.toLowerCase().includes(query));
  }, [searchQuery]);

  return (
    <Section id="skills">
      <AnimationWrapper animation="fade" className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-copper" />
          <span className="text-copper font-medium tracking-widest uppercase text-sm">Expertise</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Heading as="h2" size="xl">
            Technical Arsenal.
          </Heading>
          
          <div className="w-full md:w-72">
            <Input 
              placeholder="Search technologies or use cases..." 
              icon={<Search size={18} />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </AnimationWrapper>

      <div className="space-y-6">
        {filteredCategories.length === 0 ? (
          <div className="py-20 text-center border border-charcoal-elevated/50 rounded-2xl bg-charcoal-elevated/10">
            <p className="text-slate text-lg">No technologies found matching "{searchQuery}"</p>
          </div>
        ) : (
          filteredCategories.map((category, index) => (
            <AnimationWrapper key={category.id} animation="slideUp" delay={index * 0.1}>
              <div className="border border-charcoal-elevated rounded-2xl bg-charcoal-elevated/10 overflow-hidden backdrop-blur-sm transition-colors hover:border-copper/30">
                
                {/* Category Header (Clickable) */}
                <button 
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:bg-charcoal-elevated/20"
                >
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-ivory">{category.name}</h3>
                    <p className="text-sm text-slate mt-1">{category.description}</p>
                  </div>
                  <div className="text-copper p-2 rounded-full bg-copper/10">
                    {(expandedCategories[category.id] || searchQuery) ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                {/* Expanded Content */}
                <AnimatePresence>
                  {(expandedCategories[category.id] || searchQuery) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {category.skills.map((skill) => (
                          <div 
                            key={skill.name} 
                            className="group relative p-5 rounded-xl border border-charcoal-elevated bg-charcoal hover:bg-charcoal-elevated transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(193,119,84,0.1)] hover:border-copper/40 flex flex-col h-full"
                          >
                            <div className="flex items-center gap-4 mb-3">
                              <div className="w-10 h-10 rounded-lg bg-charcoal-elevated flex items-center justify-center p-2 group-hover:bg-ivory/5 transition-colors">
                                {/* Use official devicon SVGs via image */}
                                <img 
                                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-original.svg`} 
                                  alt={skill.name} 
                                  className="w-full h-full object-contain filter group-hover:brightness-110" 
                                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/devicon/devicon-original.svg' }}
                                />
                              </div>
                              <h4 className="font-heading font-semibold text-ivory text-lg">{skill.name}</h4>
                            </div>
                            
                            <p className="text-sm text-slate flex-grow mb-4 leading-relaxed">
                              {skill.desc}
                            </p>
                            
                            <div className="pt-3 border-t border-charcoal-elevated/50 flex items-start gap-2">
                              <Zap size={14} className="text-copper shrink-0 mt-0.5" />
                              <span className="text-xs text-slate font-medium">Use Case: {skill.useCase}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
              </div>
            </AnimationWrapper>
          ))
        )}
      </div>
    </Section>
  );
}
