import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  id?: string;
  containerClass?: string;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  id, 
  className, 
  containerClass, 
  ...props 
}) => {
  return (
    <section 
      id={id} 
      className={cn("py-20 md:py-32 overflow-hidden", className)} 
      {...props}
    >
      <div className={cn("container mx-auto px-6 md:px-12 max-w-7xl", containerClass)}>
        {children}
      </div>
    </section>
  );
};
