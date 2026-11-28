'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { WorkItem } from '@/types';
import { StackIcon } from '@/components/features/StackIcon';

interface ProjectShowcaseProps {
  items: WorkItem[];
}

type FilterTab = 'all' | 'live' | 'systems';

/** Unified project showcase highlighting live deployed apps and engineering builds. */
export function ProjectShowcase({ items }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<FilterTab>('all');

  const liveApps = items.filter((item) => Boolean(item.liveUrl));
  const systemBuilds = items.filter((item) => !item.liveUrl);

  const showLive = filter === 'all' || filter === 'live';
  const showSystems = filter === 'all' || filter === 'systems';

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All projects', count: items.length },
    { id: 'live', label: 'Live apps', count: liveApps.length },
    { id: 'systems', label: 'Systems', count: systemBuilds.length },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="text-[32px] font-medium tracking-[-0.02em] text-[var(--ink)]">
            Selected projects
          </h2>
          <p className="mt-2 max-w-[54ch] text-[17px] text-[var(--muted)]">
            Live deployed web apps and core systems builds, explained simply.
          </p>
        </div>

        <div className="flex items-center gap-6" role="tablist" aria-label="Filter projects">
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

      {/* Featured Deployed Applications */}
      {showLive && (
        <div className="mt-10 space-y-8">
          {liveApps.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="group grid grid-cols-1 overflow-hidden bg-[var(--surface)] lg:grid-cols-12"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--dark-surface)] lg:col-span-6 lg:aspect-auto lg:h-[380px]">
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

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-[28px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-2 bg-[var(--accent)] px-2.5 py-1 text-[13px] font-medium text-[var(--accent-ink)]">
                      Live deployed
                    </span>
                  </div>

                  <p className="mt-1 text-[14px] tabular-nums text-[var(--muted)]">
                    <time dateTime={item.year}>{item.year}</time> · {item.kind}
                  </p>

                  <p className="mt-3 text-[17px] leading-[1.45] text-[var(--ink)]">
                    {item.summary}
                  </p>

                  <p className="mt-2.5 text-[15px] leading-[1.5] text-[var(--muted)]">
                    {item.architecture}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[14px] font-medium text-[var(--ink)]">
                    {item.metrics.map((metric) => (
                      <li key={metric} className="tabular-nums">
                        · {metric}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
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

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="qi-btn text-[15px]"
                      >
                        Open live app
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="qi-btn-secondary text-[15px]"
                      >
                        GitHub
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Core Systems & Infrastructure Grid */}
      {showSystems && (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {systemBuilds.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="group flex flex-col bg-[var(--surface)]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--dark-surface)]">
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

              <div className="flex flex-1 flex-col p-6 sm:p-7">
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

                <p className="mt-2 text-[14px] leading-[1.5] text-[var(--muted)]">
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

                <div className="mt-auto pt-5 text-[14px] font-medium">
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
      )}
    </div>
  );
}
