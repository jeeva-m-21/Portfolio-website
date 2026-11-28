'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { WorkItem, WorkCategory } from '@/types';

interface QuietLedgerProps {
  items: WorkItem[];
}

export function QuietLedger({ items }: QuietLedgerProps) {
  const [filter, setFilter] = useState<'all' | WorkCategory>('all');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [selected, setSelected] = useState<WorkItem | null>(null);

  const filtered =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  const activeItem = filtered.find((item) => item.slug === hoveredSlug) ?? null;
  const activeIndex = activeItem ? filtered.findIndex((i) => i.slug === activeItem.slug) : -1;

  const tabs: { id: 'all' | WorkCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All work', count: items.length },
    { id: 'platforms', label: 'Platforms', count: items.filter((i) => i.category === 'platforms').length },
    { id: 'infrastructure', label: 'Infrastructure', count: items.filter((i) => i.category === 'infrastructure').length },
  ];

  return (
    <div className="relative">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[var(--ink)]">
          Selected work
        </h2>

        <div className="flex items-center gap-6" role="tablist" aria-label="Filter work by category">
          {tabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setFilter(tab.id);
                  setHoveredSlug(null);
                }}
                className={`relative pb-1 text-[15px] tabular-nums transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[var(--ink)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label} ({tab.count})
                {isActive && (
                  <motion.span
                    layoutId="ledger-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop ledger + side preview */}
      <div className="relative hidden md:block">
        <ul
          className="space-y-0"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {filtered.map((item) => {
            const isHighlighted = hoveredSlug === null || hoveredSlug === item.slug;
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredSlug(item.slug)}
                  onFocus={() => setHoveredSlug(item.slug)}
                  onClick={() => setSelected(item)}
                  className={`ledger-row grid h-[48px] w-full grid-cols-[1fr_auto_auto] items-center gap-4 text-left ${
                    isHighlighted ? 'text-[var(--ink)]' : 'text-[var(--muted)]'
                  }`}
                >
                  <span className="truncate text-[17px] font-medium">{item.title}</span>
                  <span className="w-[190px] truncate text-[14px] text-[var(--muted)]">
                    {item.kind}
                  </span>
                  <span className="w-[44px] text-right text-[14px] tabular-nums text-[var(--muted)]">
                    {item.year}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Side preview image on desktop */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              key={activeItem.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{ top: `${Math.max(0, activeIndex * 48 - 24)}px` }}
              className="pointer-events-none absolute left-[calc(100%+56px)] hidden w-[300px] lg:block"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  width={activeItem.imageWidth}
                  height={activeItem.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 text-[14px] text-[var(--muted)]">
                {activeItem.venue ?? activeItem.stack.slice(0, 3).join(' · ')}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phone composition: first 3 show 16:10 image above row */}
      <div className="space-y-6 md:hidden">
        {filtered.map((item, idx) => (
          <div key={item.slug}>
            {idx < 3 && (
              <div className="mb-3 aspect-[16/10] w-full overflow-hidden bg-[var(--surface)]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => setSelected(item)}
              className="w-full py-2 text-left"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[17px] font-medium text-[var(--ink)]">
                  {item.title}
                </span>
                <span className="text-[14px] tabular-nums text-[var(--muted)]">
                  {item.year}
                </span>
              </div>
              <p className="mt-0.5 text-[14px] text-[var(--muted)]">{item.kind}</p>
            </button>
          </div>
        ))}
      </div>

      {/* Selected project inspector dialog */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspector-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0c0e]/60 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-[640px] overflow-y-auto bg-[var(--bg)] p-6 text-[var(--ink)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[14px] text-[var(--muted)]">
                    {selected.kind} · {selected.year}
                  </p>
                  <h3
                    id="inspector-title"
                    className="mt-1 text-[28px] font-medium leading-tight tracking-[-0.02em]"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="bg-[var(--surface)] px-3 py-1.5 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--surface-strong)]"
                >
                  Close
                </button>
              </div>

              <div className="mt-5 aspect-[16/10] w-full overflow-hidden bg-[var(--surface)]">
                <img
                  src={selected.image}
                  alt={selected.imageAlt}
                  width={selected.imageWidth}
                  height={selected.imageHeight}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-5 text-[17px] leading-[1.5] text-[var(--ink)]">
                {selected.summary}
              </p>

              <div className="mt-5 bg-[var(--surface)] p-4">
                <p className="text-[14px] font-medium text-[var(--ink)]">Architecture</p>
                <p className="mt-1 text-[15px] leading-[1.5] text-[var(--muted)]">
                  {selected.architecture}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {selected.metrics.map((metric) => (
                  <div key={metric} className="bg-[var(--surface)] p-3 text-[14px] font-medium tabular-nums">
                    {metric}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-btn"
                  >
                    Open live app
                    <ArrowUpRight size={16} />
                  </a>
                )}
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-btn-secondary"
                  >
                    View repository
                    <ArrowUpRight size={16} />
                  </a>
                )}
                <Link
                  href={`/projects#${selected.slug}`}
                  onClick={() => setSelected(null)}
                  className="qi-link text-[15px] font-medium"
                >
                  Full page view
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
