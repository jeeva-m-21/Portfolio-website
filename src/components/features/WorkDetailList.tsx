import { ArrowUpRight } from 'lucide-react';
import type { WorkItem } from '@/types';
import { Reveal } from '@/components/features/MotionPrimitives';

interface WorkDetailListProps {
  items: WorkItem[];
}

export function WorkDetailList({ items }: WorkDetailListProps) {
  return (
    <div className="mt-20 space-y-24">
      {items.map((item, idx) => (
        <Reveal key={item.slug} delay={idx * 0.04}>
          <article
            id={item.slug}
            className="grid grid-cols-1 gap-8 scroll-mt-24 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[14px] tabular-nums text-[var(--muted)]">
                {item.kind} · {item.year}
                {item.venue ? ` · ${item.venue}` : ''}
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--ink)] sm:text-[34px]">
                {item.title}
              </h2>
              <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.55] text-[var(--ink)]">
                {item.summary}
              </p>

              <div className="mt-6 bg-[var(--surface)] p-5">
                <p className="text-[14px] font-medium text-[var(--ink)]">
                  System architecture
                </p>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[var(--muted)]">
                  {item.architecture}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {item.metrics.map((m) => (
                  <div
                    key={m}
                    className="bg-[var(--surface)] px-3.5 py-2.5 text-[14px] font-medium tabular-nums text-[var(--ink)]"
                  >
                    {m}
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[14px] text-[var(--muted)]">
                {item.stack.join(' · ')}
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-btn"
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
                    className="qi-btn-secondary"
                  >
                    Source on GitHub
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
