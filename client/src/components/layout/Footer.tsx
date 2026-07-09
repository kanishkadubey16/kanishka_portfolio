"use client";

import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/ui/Icons';
import { Button } from '@/components/ui/Button';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-charcoal-elevated bg-charcoal py-12 md:py-16">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-4">
              Kanishka Dubey
            </h2>
            <p className="text-slate max-w-sm text-balance">
              Full Stack Engineer, AI Specialist, and Data Architect building world-class digital experiences.
            </p>
          </div>

          <div className="flex space-x-4">
            <a href="https://github.com/kanishkadubey16" target="_blank" rel="noreferrer" className="text-slate hover:text-copper transition-colors p-2 bg-charcoal-elevated rounded-full">
              <GithubIcon size={20} />
            </a>
            <a href="https://linkedin.com/in/kanishkadubey" target="_blank" rel="noreferrer" className="text-slate hover:text-copper transition-colors p-2 bg-charcoal-elevated rounded-full">
              <LinkedinIcon size={20} />
            </a>
            <a href="mailto:hello@kanishkadubey.com" className="text-slate hover:text-copper transition-colors p-2 bg-charcoal-elevated rounded-full">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-charcoal-elevated/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate">
            © {new Date().getFullYear()} Kanishka Dubey. All rights reserved.
          </p>
          
          <Button variant="ghost" size="sm" onClick={scrollToTop} className="group">
            Back to top 
            <ArrowUp size={16} className="ml-2 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
