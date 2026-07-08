"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface AnimationWrapperProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  animation?: 'fade' | 'slideUp' | 'scale' | 'staggerContainer' | 'staggerItem';
  delay?: number;
  duration?: number;
}

export const AnimationWrapper: React.FC<AnimationWrapperProps> = ({ 
  children, 
  animation = 'slideUp', 
  delay = 0, 
  duration = 0.5,
  className,
  ...props 
}) => {
  const variants = {
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration, delay, ease: "easeOut" } }
    },
    slideUp: {
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0, transition: { duration, delay, ease: [0.22, 1, 0.36, 1] } }
    },
    scale: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1, transition: { duration, delay, ease: [0.22, 1, 0.36, 1] } }
    },
    staggerContainer: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: delay,
        }
      }
    },
    staggerItem: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration, ease: [0.22, 1, 0.36, 1] } }
    }
  };

  return (
    <motion.div
      variants={variants[animation]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
