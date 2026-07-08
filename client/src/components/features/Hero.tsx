"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TextRotator } from '@/components/ui/TextRotator';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ArrowRight, Download, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Premium Animated Background */}
      <div className="absolute inset-0 z-0 bg-charcoal">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal-elevated via-charcoal to-charcoal opacity-60" />
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-copper/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-ivory/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"
        />
        {/* Subtle noise overlay */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-5xl text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <Badge variant="copper" className="px-4 py-1.5 text-xs sm:text-sm uppercase tracking-widest backdrop-blur-md shadow-sm">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-copper opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-copper"></span>
            </span>
            Available for New Opportunities
          </Badge>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Heading as="h1" size="2xl" className="mb-4">
            Kanishka Dubey<span className="text-copper">.</span>
          </Heading>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-12 md:h-16 mb-8"
        >
          <TextRotator className="text-2xl sm:text-3xl md:text-5xl" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl text-slate max-w-2xl text-balance mb-12 leading-relaxed"
        >
          I architect and build scalable, production-ready software solutions. 
          By bridging the gap between sophisticated AI models and robust full-stack systems, 
          I turn complex data into elegant digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <MagneticButton className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto group">
              View My Work
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </MagneticButton>
          
          <MagneticButton className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto group">
              <Download className="mr-2 w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              Download Resume
            </Button>
          </MagneticButton>
          
          <MagneticButton className="w-full sm:w-auto">
            <Button variant="ghost" size="lg" className="w-full sm:w-auto group text-slate hover:text-ivory">
              <Mail className="mr-2 w-4 h-4" />
              Let's Talk
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
