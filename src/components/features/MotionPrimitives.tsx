'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 18, className }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.44, ease: EASE, delay }}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

export function HeroReveal({ children, delay = 0, className }: RevealProps) {
  const delayClass =
    delay >= 0.12
      ? 'qi-hero-rise-2'
      : delay > 0
      ? 'qi-hero-rise-1'
      : 'qi-hero-rise';

  return <div className={`${delayClass} ${className ?? ''}`}>{children}</div>;
}
