"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type MascotState = 'idle' | 'sleep' | 'wave' | 'celebrate' | 'point';

interface MascotContextType {
  mascotState: MascotState;
  setMascotState: (state: MascotState) => void;
  triggerAnimation: (state: MascotState, durationMs?: number) => void;
}

const MascotContext = createContext<MascotContextType | undefined>(undefined);

export function MascotProvider({ children }: { children: React.ReactNode }) {
  const [mascotState, setMascotState] = useState<MascotState>('wave');
  const [lastActivity, setLastActivity] = useState<number>(Date.now());

  // Track user activity to trigger sleep mode
  useEffect(() => {
    const handleActivity = () => {
      setLastActivity(Date.now());
      if (mascotState === 'sleep') {
        setMascotState('idle');
      }
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('scroll', handleActivity);

    const interval = setInterval(() => {
      if (Date.now() - lastActivity > 15000 && mascotState !== 'sleep') {
        setMascotState('sleep');
      }
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      clearInterval(interval);
    };
  }, [lastActivity, mascotState]);

  // Initial wave on load, then idle
  useEffect(() => {
    const timer = setTimeout(() => {
      setMascotState('idle');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const triggerAnimation = (state: MascotState, durationMs: number = 3000) => {
    setMascotState(state);
    setTimeout(() => {
      setMascotState('idle');
    }, durationMs);
  };

  return (
    <MascotContext.Provider value={{ mascotState, setMascotState, triggerAnimation }}>
      {children}
    </MascotContext.Provider>
  );
}

export const useMascot = () => {
  const context = useContext(MascotContext);
  if (context === undefined) {
    throw new Error('useMascot must be used within a MascotProvider');
  }
  return context;
};
