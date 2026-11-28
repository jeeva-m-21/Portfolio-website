import type { Metadata } from 'next';
import { profile, proofColumns } from '@/lib/projects';
import { HeroReveal, Reveal } from '@/components/features/MotionPrimitives';

export const metadata: Metadata = {
  title: 'About',
  description: 'Engineering philosophy and technical capabilities of Jeeva M.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 sm:px-8 sm:pt-20">
      <HeroReveal>
        <h1 className="max-w-[18ch] text-[clamp(32px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
          About Jeeva M
        </h1>
        <p className="mt-6 max-w-[58ch] text-[clamp(20px,1.7vw,26px)] leading-[1.35] text-[var(--ink)]">
          {profile.subline}
        </p>
      </HeroReveal>

      <Reveal delay={0.08}>
        <section className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-[34%_1fr] lg:gap-0">
          <div>
            <h2 className="text-[22px] font-medium text-[var(--ink)]">How I build</h2>
          </div>
          <div className="max-w-[60ch] space-y-5 text-[17px] leading-[1.55] text-[var(--ink)]">
            <p>
              First, understand the domain and its hard physical or operational constraints—whether that is a 100 μs automotive CAN-FD deadline, a Simulink sample period, or multi-tenant isolation in a legal knowledge base.
            </p>
            <p>
              Second, make the core deterministic and reproducible before adding intelligence. Third, wire retrieval, verification, or neural components behind clean boundaries so every piece can be measured and swapped.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.12}>
        <section className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-[34%_1fr] lg:gap-0">
          <div>
            <h2 className="text-[22px] font-medium text-[var(--ink)]">Capabilities</h2>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {proofColumns.map((col) => (
              <div key={col.heading}>
                <p className="mb-3 text-[16px] font-medium text-[var(--muted)]">{col.heading}</p>
                <ul className="space-y-1.5 text-[17px] text-[var(--ink)]">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
