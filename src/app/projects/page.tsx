import type { Metadata } from 'next';
import { workItems } from '@/lib/projects';
import { WorkDetailList } from '@/components/features/WorkDetailList';
import { HeroReveal } from '@/components/features/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Six selected software engineering builds spanning AI platforms, MCP developer tools, spatial search, and C++17 navigation.',
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 sm:px-8 sm:pt-20">
      <HeroReveal>
        <h1 className="max-w-[18ch] text-[clamp(32px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
          Selected projects
        </h1>
        <p className="mt-5 max-w-[56ch] text-[18px] leading-[1.5] text-[var(--muted)]">
          Six production and systems builds spanning editorial AI, local-first MCP tooling, spatial search, ML infrastructure, and zero-allocation C++17 navigation.
        </p>
      </HeroReveal>

      <WorkDetailList items={workItems} />
    </div>
  );
}
