import Link from 'next/link';
import {
  profile,
  workItems,
  experiences,
  achievements,
  proofColumns,
} from '@/lib/projects';
import { QuietLedger } from '@/components/features/QuietLedger';
import { LiveInstrument } from '@/components/features/LiveInstrument';
import { HeroReveal, Reveal } from '@/components/features/MotionPrimitives';

export default function HomePage() {
  return (
    <div>
      {/* Hero: Two doors on a dark wall */}
      <section className="bg-[var(--dark)] px-6 pb-24 pt-12 text-[var(--dark-ink)] sm:px-8 sm:pb-36 sm:pt-16">
        <div className="mx-auto max-w-[1440px]">
          <HeroReveal delay={0}>
            <h1 className="mx-auto max-w-[18ch] text-center text-[clamp(34px,3.4vw,52px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--dark-ink)]">
              Software systems
              <br />
              built to ship.
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.08}>
            <p className="mx-auto mt-6 max-w-[46ch] text-center text-[17px] leading-[1.45] text-[var(--dark-muted)]">
              Jeeva M · Software Development Engineer in Chennai. Backend retrieval engines, MCP developer tools, and real-time systems.
            </p>
          </HeroReveal>

          <HeroReveal delay={0.14}>
            <div className="mt-14 flex justify-center gap-[14px] sm:mt-16 sm:gap-[80px]">
              <Link
                href="/projects"
                className="group block w-[168px] sm:w-[280px]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--dark-surface)]">
                  <img
                    src="/images/noirlab-hq-server-racks-6v6a0404-cc.jpg"
                    alt="Compute server racks representing production platforms and developer tools"
                    width={1920}
                    height={1280}
                    decoding="async"
                    className="qi-slow-drift h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-[17px] font-medium text-[var(--dark-ink)] sm:text-[22px]">
                  Projects
                </p>
                <p className="mt-1 text-[14px] text-[var(--dark-muted)] sm:text-[17px]">
                  AI platforms, MCP &amp; C++17
                </p>
              </Link>

              <Link
                href="/experience"
                className="group block w-[168px] sm:w-[280px]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--dark-surface)]">
                  <img
                    src="/images/servers-in-a-rack.jpg"
                    alt="Structured server rack representing production engineering internships"
                    width={1886}
                    height={2835}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-[17px] font-medium text-[var(--dark-ink)] sm:text-[22px]">
                  Experience
                </p>
                <p className="mt-1 text-[14px] text-[var(--dark-muted)] sm:text-[17px]">
                  Zevaras, IISc &amp; HCLTech
                </p>
              </Link>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* Section 1: Quiet ledger + Live interactive instrument */}
      <section id="work" className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-[640px] lg:ml-[18%]">
          <Reveal>
            <QuietLedger items={workItems} />
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <LiveInstrument />
          </Reveal>
        </div>
      </section>

      {/* Section 2: About — Side facts, wide paragraph */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[34%_1fr] lg:gap-0">
            <div className="order-2 space-y-5 text-[14px] lg:order-1">
              <div>
                <p className="text-[var(--muted)]">Based in</p>
                <p className="mt-0.5 font-medium text-[var(--ink)]">{profile.location}</p>
              </div>
              <div>
                <p className="text-[var(--muted)]">Program</p>
                <p className="mt-0.5 font-medium text-[var(--ink)]">
                  M.Tech SE · VIT Chennai
                </p>
              </div>
              <div>
                <p className="text-[var(--muted)]">Academic standing</p>
                <p className="mt-0.5 tabular-nums font-medium text-[var(--ink)]">
                  {profile.education.cgpa} CGPA
                </p>
              </div>
            </div>

            <div className="order-1 max-w-[60ch] lg:order-2">
              <h2 className="text-[32px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                Engineering practice
              </h2>
              <p className="mt-4 text-[22px] leading-[1.35] text-[var(--ink)]">
                I work on the part after the demo: multi-tenant PostgreSQL and pgvector retrieval engines, local-first MCP developer tools, and zero-allocation C++17 navigation pipelines.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[34%_1fr] lg:gap-0">
            <div>
              <p className="text-[14px] font-medium text-[var(--muted)]">Record</p>
            </div>

            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-16">
              <div>
                <p className="mb-4 text-[14px] font-medium text-[var(--ink)]">Experience</p>
                <ul className="space-y-3 text-[14px]">
                  {experiences.map((exp) => (
                    <li
                      key={exp.organization}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span className="text-[var(--ink)]">{exp.organization}</span>
                      <span className="shrink-0 tabular-nums text-[var(--muted)]">
                        {exp.startDate}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 text-[14px] font-medium text-[var(--ink)]">Recognition</p>
                <ul className="space-y-3 text-[14px]">
                  {achievements.map((ach) => (
                    <li
                      key={ach.id}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span className="text-[var(--ink)]">{ach.title}</span>
                      <span className="shrink-0 tabular-nums text-[var(--muted)]">
                        {ach.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 3: Proof — Plain names in columns on Cobalt field */}
      <section className="bg-[var(--accent)] px-6 py-28 text-[var(--accent-ink)] sm:px-8 sm:py-32">
        <Reveal>
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.02em]">
                Core stack
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-9">
              {proofColumns.map((col) => (
                <div key={col.heading}>
                  <p className="mb-3 text-[17px] font-normal text-white/80">
                    {col.heading}
                  </p>
                  <ul className="space-y-1.5 text-[22px] leading-[1.4] text-white">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: Contact — Sentence, portrait, two links */}
      <section className="mx-auto max-w-[1440px] px-6 pb-8 pt-32 sm:px-8 sm:pt-40">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="sr-only">Contact</h2>
              <p className="text-[22px] font-normal leading-[1.25] tracking-[-0.02em] text-[var(--ink)] sm:text-[32px] sm:leading-[1.15]">
                Open to software engineering internships, backend roles, and AI infrastructure teams.
              </p>
            </div>

            <div className="hidden lg:col-span-2 lg:block" />

            <div className="flex items-start gap-6 lg:col-span-5 lg:gap-10">
              <div className="h-[96px] w-[96px] shrink-0 overflow-hidden bg-[var(--surface)] sm:h-[160px] sm:w-[160px]">
                <img
                  src="/images/parrys-chennai.jpg"
                  alt="Parrys Corner in Chennai, India"
                  width={1920}
                  height={3226}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-[17px] font-medium text-[var(--ink)]">
                  Start a conversation
                </p>
                <div className="mt-4 flex flex-col gap-2 text-[17px]">
                  <a href={`mailto:${profile.email}`} className="qi-link w-fit">
                    {profile.email}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-link w-fit"
                  >
                    LinkedIn
                  </a>
                </div>
                <p className="mt-5 text-[14px] text-[var(--muted)]">
                  {profile.location} · {profile.replyTime}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
