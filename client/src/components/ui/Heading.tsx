import React from 'react';
import { cn } from '@/lib/utils';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const Heading: React.FC<HeadingProps> = ({ 
  as: Component = 'h2', 
  size = 'md', 
  className, 
  children, 
  ...props 
}) => {
  const sizes = {
    sm: 'text-xl md:text-2xl',
    md: 'text-2xl md:text-4xl',
    lg: 'text-4xl md:text-5xl lg:text-6xl',
    xl: 'text-5xl md:text-7xl lg:text-8xl',
    '2xl': 'text-6xl md:text-8xl lg:text-9xl',
  };

  return (
    <Component 
      className={cn('font-heading font-bold text-ivory tracking-tight', sizes[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
};
