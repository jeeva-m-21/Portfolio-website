'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export interface Shot { label: string; src: string; w: number; h: number; alt: string; url: string; gif?: boolean }

export function Gallery({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0);
  const s = shots[i] ?? shots[0]!;
  return (
    <div>
      <div role="tablist" aria-label="Project visuals" className="mb-4 flex flex-wrap gap-1.5">
        {shots.map((x, n) => (
          <button
            key={x.label}
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`mono rounded-md border px-3 py-1.5 text-[12px] transition-colors ${
              n === i ? 'border-[var(--ink)] bg-[var(--ink)] text-white' : 'border-[var(--line)] bg-white text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="frame">
        <div className="frame-bar">
          <i /><i /><i />
          <span className="mono ml-3 truncate text-[11px] text-[var(--faint)]">{s.url}</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={s.src}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              width={s.w}
              height={s.h}
              unoptimized={s.gif}
              sizes="(min-width: 1024px) 900px, 100vw"
              className="h-auto w-full"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
