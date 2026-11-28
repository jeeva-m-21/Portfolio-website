import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile, experiences, achievements } from '@/lib/projects';
import { HeroReveal, Reveal } from '@/components/features/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Engineering internships at Zevaras, IISc Bangalore, and HCLTech, plus academic recognition.',
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 sm:px-8 sm:pt-20">
      <HeroReveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="max-w-[18ch] text-[clamp(32px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
              Experience &amp; record
            </h1>
            <p className="mt-5 max-w-[56ch] text-[18px] leading-[1.5] text-[var(--muted)]">
              Applied engineering across production legal RAG, precision agriculture at IISc Bangalore, and enterprise software at HCLTech.
            </p>
          </div>
          <Link href="/resume.pdf" target="_blank" className="qi-btn">
            Download resume PDF
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </HeroReveal>

      <section className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-[34%_1fr] lg:gap-0">
        <div>
          <h2 className="text-[22px] font-medium text-[var(--ink)]">Internships</h2>
        </div>

        <div className="space-y-14">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.organization} delay={idx * 0.05}>
              <article className="bg-[var(--surface)] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[22px] font-medium text-[var(--ink)]">
                    {exp.organization}
                  </h3>
                  <span className="text-[14px] tabular-nums text-[var(--muted)]">
                    {exp.startDate} — {exp.endDate}
                  </span>
                </div>
                <p className="mt-1 text-[16px] text-[var(--muted)]">
                  {exp.role} · {exp.location}
                </p>

                <ul className="mt-5 space-y-2.5 text-[16px] leading-[1.55] text-[var(--ink)]">
                  {exp.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>

                <p className="mt-5 text-[14px] text-[var(--muted)]">
                  {exp.technologies.join(' · ')}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-[34%_1fr] lg:gap-0">
        <div>
          <h2 className="text-[22px] font-medium text-[var(--ink)]">Education &amp; awards</h2>
        </div>

        <div className="space-y-6">
          <Reveal>
            <div className="bg-[var(--surface)] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[20px] font-medium text-[var(--ink)]">
                  {profile.education.institution}
                </h3>
                <span className="text-[14px] tabular-nums text-[var(--muted)]">
                  {profile.education.graduation}
                </span>
              </div>
              <p className="mt-1 text-[16px] text-[var(--muted)]">
                {profile.education.degree} · CGPA {profile.education.cgpa}
              </p>
            </div>
          </Reveal>

          {achievements.map((ach, idx) => (
            <Reveal key={ach.id} delay={idx * 0.04}>
              <div className="bg-[var(--surface)] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-medium text-[var(--ink)]">{ach.title}</h3>
                  <span className="text-[14px] tabular-nums text-[var(--muted)]">{ach.year}</span>
                </div>
                <p className="mt-1 text-[15px] text-[var(--muted)]">{ach.subtitle}</p>
                <p className="mt-2 text-[15px] text-[var(--ink)]">{ach.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
