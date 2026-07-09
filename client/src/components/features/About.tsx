"use client";

import React from 'react';
import { Section } from '@/components/layout/Section';
import { Heading } from '@/components/ui/Heading';
import { AnimationWrapper } from '@/components/ui/AnimationWrapper';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Code2, Trophy, BrainCircuit, Star, GraduationCap } from 'lucide-react';

const timelineData: TimelineItem[] = [
  {
    id: "t1",
    year: "2024 - 2028",
    title: "B.Tech (Artificial Intelligence)",
    description: "Newton School of Technology, Rishihood University.",
  },
  {
    id: "t3",
    year: "2023 - 2024",
    title: "Intermediate (Class XII)",
    description: "Hariom Public School.",
  },
  {
    id: "t4",
    year: "2021 - 2022",
    title: "Matriculation (Class X)",
    description: "Carmel Convent Sr. Sec School.",
  },
];

const certifications = [
  {
    title: "Data Analytics & Visualization",
    issuer: "Accenture North America (Virtual)",
    date: "July 2024",
    description: "Performed data cleaning, modeling, and advised clients through structured presentation of insights."
  }
];

const achievements = [
  { id: 1, title: "LeetCode Problems", value: 200, suffix: "+", icon: <Code2 className="w-6 h-6 text-copper mb-4" /> },
  { id: 2, title: "Codeforces Rating", value: 1106, suffix: "", icon: <Star className="w-6 h-6 text-copper mb-4" /> },
  { id: 3, title: "CodeChef Division", value: 3, suffix: "", icon: <Trophy className="w-6 h-6 text-copper mb-4" /> },
  { id: 4, title: "AI/ML Projects", value: 10, suffix: "+", icon: <BrainCircuit className="w-6 h-6 text-copper mb-4" /> },
];

export default function About() {
  return (
    <Section id="about" className="bg-charcoal-elevated/10">
      <AnimationWrapper animation="fade" className="mb-16 md:mb-24">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-copper" />
          <span className="text-copper font-medium tracking-widest uppercase text-sm">Professional Journey</span>
        </div>
        <Heading as="h2" size="xl">
          Education & Achievements.
        </Heading>
      </AnimationWrapper>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        
        {/* Left Column: Intro & Highlights */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          
          <AnimationWrapper animation="slideUp" delay={0.1}>
            <div className="prose prose-invert max-w-none">
              <p className="text-lg md:text-xl text-slate leading-relaxed mb-6">
                I am an ambitious Computer Science undergraduate specializing in Artificial Intelligence at Newton School of Technology. My technical foundation is built on rigorous hands-on projects spanning Full Stack Development and AI/ML.
              </p>
              <p className="text-lg md:text-xl text-slate leading-relaxed mb-6">
                Beyond building web applications, I am deeply invested in algorithmic problem solving and competitive programming. I actively compete on platforms like Codeforces and CodeChef, constantly pushing my analytical thinking limits.
              </p>
            </div>
          </AnimationWrapper>

          {/* Certifications */}
          <AnimationWrapper animation="slideUp" delay={0.15}>
            <h3 className="flex items-center gap-3 text-2xl font-heading font-semibold text-ivory mb-6 mt-2">
              <Star className="text-copper" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-charcoal border border-charcoal-elevated/50 hover:border-copper/30 transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-heading font-bold text-ivory">{cert.title}</h4>
                    <span className="text-xs font-mono text-copper bg-copper/10 px-2 py-1 rounded-full">{cert.date}</span>
                  </div>
                  <p className="text-sm font-medium text-slate/80 mb-3">{cert.issuer}</p>
                  <p className="text-sm text-slate">{cert.description}</p>
                </div>
              ))}
            </div>
          </AnimationWrapper>

          {/* Extracurriculars */}
          <AnimationWrapper animation="slideUp" delay={0.2}>
            <h3 className="flex items-center gap-3 text-2xl font-heading font-semibold text-ivory mb-6">
              <Trophy className="text-copper" />
              Extra-Curricular
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="hover:border-copper/30 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg text-copper">Cricket</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate text-sm">Represented district in Cricket competition.</p>
                </CardContent>
              </Card>
              <Card className="hover:border-copper/30 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg text-copper">Spell Bee</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate text-sm">Participated in State-Level Spell Bee Competition.</p>
                </CardContent>
              </Card>
            </div>
          </AnimationWrapper>

          {/* Achievements Grid */}
          <AnimationWrapper animation="slideUp" delay={0.3}>
            <h3 className="flex items-center gap-3 text-2xl font-heading font-semibold text-ivory mb-6 mt-6">
              <BrainCircuit className="text-copper" />
              By The Numbers
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <AnimationWrapper 
                  key={item.id} 
                  animation="scale" 
                  delay={0.1 * index}
                >
                  <Card className="flex flex-col justify-center items-center text-center p-6 hover:-translate-y-1 transition-transform group">
                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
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
            <h3 className="flex items-center gap-3 text-2xl font-heading font-semibold text-ivory mb-8">
              <GraduationCap className="text-copper" />
              Timeline
            </h3>
            <Timeline items={timelineData} />
          </AnimationWrapper>
        </div>

      </div>
    </Section>
  );
}
