"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "AI Developer",
  "Machine Learning Enthusiast",
  "Data Analyst",
  "Backend Engineer",
  "Problem Solver",
];

export function TextRotator({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("relative overflow-hidden h-[1.5em] flex items-center justify-center", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center font-heading font-medium text-copper"
        >
          {roles[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
