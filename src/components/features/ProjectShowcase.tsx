'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { WorkItem, WorkCategory } from '@/types';
import { StackIcon } from '@/components/features/StackIcon';

interface ProjectShowcaseProps {
  items: WorkItem[];
}

/** Unified, filterable single-page project view with plain-English explanations. */
export function ProjectShowcase({ items }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<'all' | WorkCategory>('all');

  const filtered =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  const tabs: { id: 'all' | WorkCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All projects', count: items.length },
    { id: 'platforms', label: 'Platforms', count: items.filter((i) => i.category === 'platforms').length },
    { id: 'infrastructure', label: 'Infrastructure', count: items.filter((i) => i.category === 'infrastructure').length },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="text-[32px] font-medium tracking-[-0.02em] text-[var(--ink)]">
            Selected projects
          </h2>
          <p className="mt-2 max-w-[54ch] text-[17px] text-[var(--muted)]">
            Six production and systems builds explained simply: what each does, how it is built, and what it ships.
          </p>
        </div>

        <div className="flex items-center gap-6" role="tablist" aria-label="Filter projects by category">
          {tabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`relative pb-1 text-[15px] tabular-nums transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[var(--ink)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label} ({tab.count})
                {isActive && (
                  <motion.span
                    layoutId="project-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="group flex flex-col bg-[var(--surface)]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--dark-surface)]">
              <img
                src={item.image}
                alt={item.imageAlt}
                width={item.imageWidth}
                height={item.imageHeight}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[22px] font-medium tracking-[-0.01em] text-[var(--ink)]">
                  {item.title}
                </h3>
                <time dateTime={item.year} className="text-[14px] tabular-nums text-[var(--muted)]">
                  {item.year}
                </time>
              </div>
              <p className="mt-1 text-[14px] text-[var(--muted)]">{item.kind}</p>

              <p className="mt-3 text-[16px] leading-[1.45] text-[var(--ink)]">
                {item.summary}
              </p>

              <p className="mt-2.5 text-[14px] leading-[1.5] text-[var(--muted)]">
                {item.architecture}
              </p>

              <ul className="mt-4 space-y-1 text-[14px] text-[var(--ink)]">
                {item.metrics.map((metric) => (
                  <li key={metric} className="tabular-nums">
                    · {metric}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 bg-[var(--bg)] px-2.5 py-1 text-[13px] text-[var(--ink)]"
                  >
                    <StackIcon name={tech} size={12} className="text-[var(--accent)]" />
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-5 pt-5 text-[14px] font-medium">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-link inline-flex items-center gap-1"
                  >
                    Live app
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {item.github && (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-link inline-flex items-center gap-1"
                  >
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
