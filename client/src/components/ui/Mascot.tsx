"use client";

import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { useMascot } from '@/context/MascotContext';

export function Mascot() {
  const { mascotState } = useMascot();
  
  // Track mouse for the drone's "eye" to follow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position between -1 and 1
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Translate mouse position to eye movement
  const eyeX = useTransform(smoothMouseX, [-1, 1], [-10, 10]);
  const eyeY = useTransform(smoothMouseY, [-1, 1], [-10, 10]);

  // Define animations based on state
  const variants = {
    idle: {
      y: [0, -15, 0],
      rotateZ: [0, 2, -2, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    },
    wave: {
      y: [0, -20, 0, -20, 0],
      rotateZ: [0, 15, -15, 15, 0],
      transition: { duration: 2, ease: "easeInOut" }
    },
    sleep: {
      y: [0, 5, 0],
      scale: 0.9,
      opacity: 0.5,
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
    },
    celebrate: {
      y: [0, -40, 0],
      rotateY: [0, 360],
      scale: [1, 1.2, 1],
      transition: { duration: 1.5, ease: "easeOut" }
    },
    point: {
      x: [0, 20, 0],
      rotateZ: 10,
      transition: { duration: 1, repeat: Infinity }
    }
  };

  return (
    <motion.div 
      className="fixed bottom-8 right-8 z-[100] w-24 h-24 pointer-events-none hidden md:block"
      variants={variants}
      animate={mascotState}
      initial="wave"
    >
      {/* Outer Glow Ring */}
      <motion.div 
        className="absolute inset-0 rounded-full border border-copper/30 shadow-[0_0_20px_rgba(193,119,84,0.3)]"
        animate={{ 
          rotateX: [0, 360], 
          rotateY: [0, 360] 
        }}
        transition={{ 
          duration: mascotState === 'sleep' ? 20 : mascotState === 'celebrate' ? 2 : 10, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        style={{ transformStyle: "preserve-3d" }}
      />
      
      {/* Inner Core */}
      <div className="absolute inset-2 bg-gradient-to-br from-charcoal-elevated to-charcoal rounded-full shadow-xl flex items-center justify-center overflow-hidden border border-charcoal-elevated">
        
        {/* The Eye */}
        <motion.div 
          className="w-10 h-10 rounded-full bg-charcoal-elevated/80 flex items-center justify-center relative overflow-hidden shadow-inner"
          style={{ x: eyeX, y: eyeY }}
        >
          {/* Iris */}
          <motion.div 
            className="w-6 h-6 rounded-full bg-copper flex items-center justify-center shadow-[0_0_15px_rgba(193,119,84,0.8)]"
            animate={{
              scale: mascotState === 'sleep' ? [1, 0.1, 1] : 1,
              opacity: mascotState === 'sleep' ? 0.2 : 1
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            {/* Pupil */}
            <div className="w-2 h-2 rounded-full bg-ivory/90" />
          </motion.div>
          
          {/* Eye Lid for blinking */}
          <motion.div 
            className="absolute top-0 left-0 w-full bg-charcoal h-full origin-top"
            animate={{ 
              scaleY: mascotState === 'sleep' ? 0.9 : [0, 1, 0] 
            }}
            transition={{
              duration: mascotState === 'sleep' ? 0.5 : 0.2,
              repeat: mascotState === 'sleep' ? 0 : Infinity,
              repeatDelay: 4 + Math.random() * 2
            }}
          />
        </motion.div>
      </div>

      {/* Floating particles (only visible when celebrating) */}
      {mascotState === 'celebrate' && (
        <>
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-copper"
              initial={{ top: "50%", left: "50%", opacity: 1, scale: 0 }}
              animate={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: 0,
                scale: 1.5
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}
