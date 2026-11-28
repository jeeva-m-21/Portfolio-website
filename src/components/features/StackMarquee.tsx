'use client';

import { StackIcon } from '@/components/features/StackIcon';

const ROW_ONE = [
  'Python',
  'TypeScript',
  'C++17',
  'FastAPI',
  'Next.js',
  'React',
  'PostgreSQL',
  'Redis',
];

const ROW_TWO = [
  'PyTorch',
  'Docker',
  'Kubernetes',
  'Tailwind CSS',
  'Vitest',
  'Linux',
  'Git',
  'GitHub',
];

function MarqueeTrack({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="group flex overflow-hidden py-2">
      <div
        className={`flex shrink-0 items-center gap-3 ${
          reverse ? 'qi-marquee-reverse' : 'qi-marquee'
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 bg-[var(--bg)] px-4 py-2.5 text-[15px] font-medium text-[var(--ink)]"
          >
            <StackIcon name={item} size={16} className="text-[var(--accent)]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Continuous dual-track tech stack marquee with official SVG icons. */
export function StackMarquee() {
  return (
    <div
      aria-label="Core engineering stack"
      className="bg-[var(--surface)] py-5"
    >
      <div className="mx-auto max-w-[1440px]">
        <MarqueeTrack items={ROW_ONE} />
        <MarqueeTrack items={ROW_TWO} reverse />
      </div>
    </div>
  );
}
