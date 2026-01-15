
import React from 'react';

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export const Title: React.FC<TextProps> = ({ children, className = '' }) => (
  <h1 className={`text-4xl md:text-6xl font-light tracking-tight text-white leading-tight ${className}`}>
    {children}
  </h1>
);

export const Subtitle: React.FC<TextProps> = ({ children, className = '' }) => (
  <h2 className={`text-2xl md:text-3xl font-light tracking-tight text-gray-300 ${className}`}>
    {children}
  </h2>
);

export const SectionTitle: React.FC<TextProps> = ({ children, className = '' }) => (
  <h3 className={`text-sm uppercase tracking-[0.2em] font-medium text-gray-500 mb-8 ${className}`}>
    {children}
  </h3>
);

export const Paragraph: React.FC<TextProps> = ({ children, className = '' }) => (
  <p className={`text-lg leading-relaxed text-gray-400 font-light ${className}`}>
    {children}
  </p>
);
