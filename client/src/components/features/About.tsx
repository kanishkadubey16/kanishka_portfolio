"use client";

import React from 'react';
import { Section } from '@/components/layout/Section';
import { Heading } from '@/components/ui/Heading';
import { AnimationWrapper } from '@/components/ui/AnimationWrapper';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Code2, Database, BrainCircuit, Terminal, GraduationCap, Trophy } from 'lucide-react';

const timelineData: TimelineItem[] = [
  {
    id: "t1",
    year: "The Beginning",
    title: "First Lines of Code",
    description: "Started programming out of curiosity, writing simple scripts and falling in love with problem-solving.",
  },
  {
    id: "t2",
    year: "Foundation",
    title: "Full Stack Development",
    description: "Mastered modern web technologies, building end-to-end applications with React, Node.js, and complex databases.",
  },
  {
    id: "t3",
    year: "Evolution",
    title: "AI & Data Analytics",
    description: "Shifted focus towards data. Started integrating Machine Learning models into web applications and building data pipelines.",
  },
  {
    id: "t4",
    year: "Present",
    title: "Architecting Solutions",
    description: "Currently focused on building scalable, production-ready software that solves real-world problems efficiently.",
  },
];

const achievements = [
  { id: 1, title: "Projects Completed", value: 40, suffix: "+", icon: <Code2 className="w-6 h-6 text-copper mb-4" /> },
  { id: 2, title: "Technologies Mastered", value: 15, suffix: "+", icon: <Terminal className="w-6 h-6 text-copper mb-4" /> },
  { id: 3, title: "Data Pipelines Built", value: 10, suffix: "+", icon: <Database className="w-6 h-6 text-copper mb-4" /> },
  { id: 4, title: "AI Models Deployed", value: 5, suffix: "+", icon: <BrainCircuit className="w-6 h-6 text-copper mb-4" /> },
];

export default function About() {
  return (
    <Section id="about" className="bg-charcoal-elevated/10">
      <AnimationWrapper animation="fade" className="mb-16 md:mb-24">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-copper" />
          <span className="text-copper font-medium tracking-widest uppercase text-sm">About Me</span>
        </div>
        <Heading as="h2" size="xl">
          The Journey So Far.
        </Heading>
      </AnimationWrapper>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        
        {/* Left Column: Intro & Highlights */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          
          <AnimationWrapper animation="slideUp" delay={0.1}>
            <div className="prose prose-invert max-w-none">
              <p className="text-lg md:text-xl text-slate leading-relaxed mb-6">
                I am a passionate Software Engineer driven by the desire to build things that matter. 
                My journey hasn't been a straight line—it's been a continuous loop of learning, failing, 
                optimizing, and iterating.
              </p>
              <p className="text-lg md:text-xl text-slate leading-relaxed mb-6">
                While my foundation is deeply rooted in Full Stack Development, my true passion lies 
                at the intersection of <span className="text-ivory font-medium">Artificial Intelligence, Data Analytics, and Backend Architecture</span>. 
                I don't just write code; I architect systems that transform complex data into intuitive, 
                scalable products.
              </p>
              <p className="text-lg md:text-xl text-slate leading-relaxed">
                Whether I'm designing a resilient API, deploying a machine learning model, or crafting a 
                pixel-perfect user interface, my goal remains the same: <span className="text-ivory font-medium">Solving hard problems with elegant engineering</span>.
              </p>
            </div>
          </AnimationWrapper>

          {/* Education */}
          <AnimationWrapper animation="slideUp" delay={0.2}>
            <h3 className="flex items-center gap-3 text-2xl font-heading font-semibold text-ivory mb-6">
              <GraduationCap className="text-copper" />
              Education
            </h3>
            <Card className="hover:border-charcoal-elevated">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                  <div>
                    <CardTitle className="text-xl">Bachelor of Technology</CardTitle>
                    <p className="text-copper font-medium mt-1">Computer Science & Engineering</p>
                  </div>
                  <span className="text-sm text-slate font-medium bg-charcoal-elevated px-3 py-1 rounded-full w-fit">
                    2020 - 2024
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate text-sm">
                  Focused on Data Structures, Algorithms, Database Management Systems, and Artificial Intelligence. 
                  Graduated with honors, leading multiple technical projects and hackathon teams.
                </p>
              </CardContent>
            </Card>
          </AnimationWrapper>

          {/* Achievements Grid */}
          <AnimationWrapper animation="slideUp" delay={0.3}>
            <h3 className="flex items-center gap-3 text-2xl font-heading font-semibold text-ivory mb-6">
              <Trophy className="text-copper" />
              By The Numbers
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <AnimationWrapper 
                  key={item.id} 
                  animation="scale" 
                  delay={0.1 * index}
                >
                  <Card className="flex flex-col justify-center items-center text-center p-6 hover:-translate-y-1 transition-transform">
                    {item.icon}
                    <AnimatedCounter 
                      value={item.value} 
                      suffix={item.suffix} 
                      className="text-4xl md:text-5xl font-heading font-bold text-ivory mb-2"
                    />
                    <p className="text-sm text-slate font-medium">{item.title}</p>
                  </Card>
                </AnimationWrapper>
              ))}
            </div>
          </AnimationWrapper>

        </div>

        {/* Right Column: Timeline */}
        <div className="lg:col-span-5">
          <AnimationWrapper animation="slideUp" delay={0.4} className="sticky top-32">
            <h3 className="text-2xl font-heading font-semibold text-ivory mb-8">The Timeline</h3>
            <Timeline items={timelineData} />
            
            {/* Personal Highlights Bento */}
            <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-charcoal-elevated/50 to-transparent border border-charcoal-elevated">
              <h4 className="text-lg font-heading font-semibold text-ivory mb-4">Development Philosophy</h4>
              <ul className="space-y-3">
                {['Build for scale, design for humans.', 'Strong typing over late-night debugging.', 'Data should drive decisions.', 'Simplicity is the ultimate sophistication.'].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate">
                    <div className="w-1.5 h-1.5 rounded-full bg-copper mt-1.5 flex-shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </AnimationWrapper>
        </div>

      </div>
    </Section>
  );
}
