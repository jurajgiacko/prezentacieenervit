'use client';

import React from 'react';

interface SlideWrapperProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
}

export default function SlideWrapper({ children, className = '', gradient = 'from-white to-gray-50' }: SlideWrapperProps) {
  return (
    <section className={`w-full h-full min-h-screen flex flex-col items-center justify-center px-6 py-12 md:px-16 md:py-20 bg-gradient-to-br ${gradient} snap-start snap-always ${className}`}>
      {children}
    </section>
  );
}
