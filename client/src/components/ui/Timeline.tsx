"use client";

import React from 'react';
import { motion } from 'framer-motion';

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative border-l border-charcoal-elevated/50 ml-3 md:ml-6 space-y-12 py-4">
      {items.map((item, index) => (
        <motion.div 
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-8 md:pl-12"
        >
          {/* Node */}
          <div className="absolute w-4 h-4 bg-charcoal border-2 border-copper rounded-full -left-[9px] top-1.5 shadow-[0_0_10px_rgba(193,119,84,0.5)]" />
          
          <div className="flex flex-col">
            <span className="text-sm font-bold text-copper mb-1 tracking-widest uppercase">
              {item.year}
            </span>
            <h4 className="text-xl font-heading font-semibold text-ivory mb-2">
              {item.title}
            </h4>
            <p className="text-slate text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
