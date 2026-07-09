"use client";

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TextRotator } from '@/components/ui/TextRotator';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

// Word-by-word animation variants
const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.2 * i },
  }),
};

const child = {
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 12, stiffness: 100 },
  },
  hidden: {
    opacity: 0,
    y: 20,
    transition: { type: "spring", damping: 12, stiffness: 100 },
  },
};

export default function Hero() {
  const summaryText = "Computer Science undergraduate with a strong foundation in full-stack development and AI/ML. Actively solving complex problems with 200+ LeetCode solutions and competitive programming.";
  const words = summaryText.split(" ");
  
  // High-level interactive mouse tracking spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Interactive Spotlight Cursor */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-[500px] h-[500px] rounded-full z-0 mix-blend-screen"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(193, 119, 84, 0.15) 0%, transparent 60%)",
        }}
      />
      {/* Premium Animated Background */}
      <div className="absolute inset-0 z-0 bg-charcoal">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal-elevated via-charcoal to-charcoal opacity-60" />
        <motion.div
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.3, 0.15],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-copper/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.25, 1],
            opacity: [0.1, 0.25, 0.1],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-ivory/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"
        />
        {/* Subtle noise overlay */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-5xl flex flex-col items-center mt-10">
        
        {/* Profile Photo with high-end reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
          className="relative mb-8 group"
        >
          <div className="absolute inset-0 rounded-full bg-copper/20 blur-xl group-hover:bg-copper/40 transition-all duration-700" />
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-charcoal-elevated/50 relative z-10 p-1 bg-charcoal">
            <div className="w-full h-full rounded-full overflow-hidden bg-charcoal-elevated">
              <img 
                src="/profile.jpg" 
                alt="Kanishka Dubey" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&q=80' }}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mb-6"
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
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 50 }}
          className="text-center"
        >
          <Heading as="h1" size="2xl" className="mb-4 text-center">
            Kanishka Dubey<span className="text-copper">.</span>
          </Heading>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="h-12 md:h-16 mb-8 text-center w-full"
        >
          <TextRotator className="text-2xl sm:text-3xl md:text-4xl justify-center w-full" />
        </motion.div>

        {/* Word-by-word animated paragraph */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg md:text-xl text-slate max-w-3xl text-balance mb-12 leading-relaxed text-center flex flex-wrap justify-center gap-x-1.5"
        >
          {words.map((word, index) => (
            <motion.span variants={child} key={index} className="inline-block">
              {word}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <MagneticButton>
            <Button size="lg" className="w-full sm:w-auto group" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </MagneticButton>
          
          <MagneticButton>
            <Button variant="outline" size="lg" className="w-full sm:w-auto group" onClick={() => window.open('mailto:kanishka.dubey2024@nst.rishihood.edu.in')}>
              <Mail className="mr-2 w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              Email Me
            </Button>
          </MagneticButton>
          
          <div className="flex gap-4 sm:ml-4 mt-4 sm:mt-0">
            <MagneticButton>
              <a href="https://github.com/kanishkadubey16" target="_blank" rel="noreferrer" className="text-slate hover:text-copper transition-colors p-3 bg-charcoal-elevated/50 hover:bg-charcoal-elevated rounded-full block border border-transparent hover:border-copper/30">
                <GithubIcon size={20} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="https://linkedin.com/in/kanishkadubey" target="_blank" rel="noreferrer" className="text-slate hover:text-copper transition-colors p-3 bg-charcoal-elevated/50 hover:bg-charcoal-elevated rounded-full block border border-transparent hover:border-copper/30">
                <LinkedinIcon size={20} />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
