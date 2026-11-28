import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import {
  profile,
  workItems,
  experiences,
  achievements,
  proofColumns,
} from '@/lib/projects';
import { QuietLedger } from '@/components/features/QuietLedger';
import { LiveInstrument } from '@/components/features/LiveInstrument';
import { StackMarquee } from '@/components/features/StackMarquee';
import { StackIcon } from '@/components/features/StackIcon';
import { HeroReveal, Reveal } from '@/components/features/MotionPrimitives';

export default function HomePage() {
  return (
    <div>
      {/* Hero: Single-page SDE resume header + two technical doors */}
      <section className="bg-[var(--dark)] px-6 pb-20 pt-10 text-[var(--dark-ink)] sm:px-8 sm:pb-28 sm:pt-14">
        <div className="mx-auto max-w-[1440px]">
          <HeroReveal delay={0}>
            <h1 className="mx-auto max-w-[18ch] text-center text-[clamp(34px,3.4vw,52px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--dark-ink)]">
              Software systems
              <br />
              built to ship.
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.08}>
            <p className="mx-auto mt-5 max-w-[52ch] text-center text-[17px] leading-[1.45] text-[var(--dark-muted)]">
              {profile.name} · {profile.role} · {profile.education.degree}, VIT Chennai ({profile.education.cgpa})
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="qi-btn text-[15px]"
              >
                <FileText size={16} />
                Resume PDF
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[var(--dark-surface)] px-4 py-3 text-[15px] font-medium text-[var(--dark-ink)] transition-colors duration-150 hover:bg-[#1f2228]"
              >
                GitHub
                <ArrowUpRight size={15} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[var(--dark-surface)] px-4 py-3 text-[15px] font-medium text-[var(--dark-ink)] transition-colors duration-150 hover:bg-[#1f2228]"
              >
                LinkedIn
                <ArrowUpRight size={15} />
              </a>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.14}>
            <div className="mt-12 flex justify-center gap-[14px] sm:mt-14 sm:gap-[80px]">
              <Link
                href="#projects"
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
                href="#experience"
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

      {/* Moving tech stack marquee with official SVG icons */}
      <StackMarquee />

      {/* Section 1: Resume Experience, Education & Recognition */}
      <section id="experience" className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[34%_1fr] lg:gap-12">
            <div className="space-y-10">
              <div>
                <h2 className="text-[32px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Experience
                </h2>
                <p className="mt-3 max-w-[36ch] text-[17px] leading-[1.45] text-[var(--muted)]">
                  Backend retrieval engines, edge computer vision, and enterprise engineering.
                </p>
              </div>

              <div className="space-y-4 bg-[var(--surface)] p-5 text-[14px]">
                <p className="font-medium text-[var(--ink)]">Education</p>
                <div>
                  <p className="font-medium text-[var(--ink)]">{profile.education.institution}</p>
                  <p className="mt-0.5 text-[var(--muted)]">{profile.education.degree}</p>
                  <p className="mt-1 tabular-nums font-medium text-[var(--accent)]">
                    {profile.education.cgpa} CGPA · {profile.education.graduation}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-[14px]">
                <p className="font-medium text-[var(--ink)]">Recognition</p>
                <ul className="space-y-3">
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

            <div className="space-y-8">
              {experiences.map((exp) => (
                <article
                  key={`${exp.organization}-${exp.startDate}`}
                  className="bg-[var(--surface)] p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[22px] font-medium tracking-[-0.01em] text-[var(--ink)]">
                      {exp.organization}
                    </h3>
                    <span className="text-[14px] tabular-nums text-[var(--muted)]">
                      {exp.startDate} – {exp.endDate} · {exp.location}
                    </span>
                  </div>
                  <p className="mt-1 text-[16px] font-medium text-[var(--accent)]">
                    {exp.role}
                  </p>

                  <ul className="mt-4 space-y-2 text-[16px] leading-[1.5] text-[var(--ink)]">
                    {exp.contributions.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="text-[var(--muted)]" aria-hidden="true">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 bg-[var(--bg)] px-2.5 py-1 text-[13px] font-medium text-[var(--ink)]"
                      >
                        <StackIcon name={tech} size={13} className="text-[var(--accent)]" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 2: Projects Ledger + Technical Cards + Live RRF Instrument */}
      <section id="projects" className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <QuietLedger items={workItems} />
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <LiveInstrument />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {workItems.map((item) => (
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
                    <span className="text-[14px] tabular-nums text-[var(--muted)]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">{item.kind}</p>

                  <p className="mt-3 text-[15px] leading-[1.5] text-[var(--ink)]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-1 text-[14px] text-[var(--muted)]">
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

                  <div className="mt-auto flex flex-wrap gap-4 pt-5 text-[14px] font-medium">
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
        </Reveal>
      </section>

      {/* Section 3: Core stack with icons on Cobalt field */}
      <section id="stack" className="bg-[var(--accent)] px-6 py-24 text-[var(--accent-ink)] sm:px-8 sm:py-28">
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
                  <ul className="space-y-2 text-[20px] leading-[1.4] text-white">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <StackIcon name={item} size={16} className="shrink-0 text-white/90" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: Contact — Sentence, portrait, links */}
      <section id="contact" className="mx-auto max-w-[1440px] px-6 pb-8 pt-24 sm:px-8 sm:pt-32">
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
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qi-link w-fit"
                  >
                    Download Resume PDF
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
