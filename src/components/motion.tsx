'use client';

import { motion, useInView, useReducedMotion, animate } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function Reveal({
  children, delay = 0, className, y = 18,
}: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Animates the numeric part of strings like "−43%", "1.5s→0.35s", "1,000+" when scrolled into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  const [n, setN] = useState(0);
  const target = match ? parseFloat((match[2] ?? '0').replace(/,/g, '')) : 0;
  const decimals = match?.[2]?.includes('.') ? (match[2].split('.')[1]?.length ?? 0) : 0;
  const simple = !!match && !/→/.test(value);

  useEffect(() => {
    if (!inView || !simple || reduce) return;
    const c = animate(0, target, { duration: 1.2, ease: [0.22, 1, 0.36, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, simple, reduce, target]);

  if (!match || !simple) return <span ref={ref} className={className}>{value}</span>;
  const shown = inView && !reduce ? n : target;
  const text = shown.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span ref={ref} className={className}>{match[1]}{text}{match[3]}</span>;
}
