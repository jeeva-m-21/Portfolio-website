import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check, FileText, Mail, MapPin, GraduationCap, Trophy } from 'lucide-react';
import { npmDownloads, recent, profile, lekt, kenwise, projects, experiences, achievements, skills, imageCredits, type Featured } from '@/lib/projects';
import { Reveal, CountUp } from '@/components/motion';
import { Gallery, type Shot } from '@/components/Gallery';
import { Icon, Tag, GithubMark, LinkedinMark } from '@/components/Icon';
import { OpenSource } from '@/components/Oss';
import { Hackathon } from '@/components/Hackathon';

const lektShots: Shot[] = [
  { label: 'Feed', src: '/projects/lekt/feed.png', w: 1440, h: 900, alt: 'Lekt daily feed of verified paper cards', url: 'lekt.jeeva.website/feed' },
  { label: 'Two-layer reader', src: '/projects/lekt/reader.png', w: 1440, h: 900, alt: 'Lekt reader with compact guide and original text layers', url: 'lekt.jeeva.website/paper' },
  { label: 'Architecture', src: '/projects/lekt/architecture.png', w: 3600, h: 2120, alt: 'Lekt architecture: harvest, admission gate, LLM card, grounding gate, Postgres, FastAPI, Next.js and Expo', url: 'architecture.svg' },
  { label: 'Measured results', src: '/projects/lekt/metrics.png', w: 3200, h: 1880, alt: 'Lekt in numbers: grounding, cache and latency improvements', url: 'docs/diagrams/metrics.png' },
];
const kenwiseShots: Shot[] = [
  { label: 'Live demo', src: '/projects/kenwise/demo.gif', w: 940, h: 704, alt: 'Terminal session where a coding agent calls the kenwise MCP server get_map tool', url: 'terminal · omp + kenwise mcp', gif: true },
  { label: 'Benchmark', src: '/projects/kenwise/benchmark.png', w: 2933, h: 1087, alt: 'Kenwise benchmark: agent cost down 43 percent and tool calls per question down from 53 to 15', url: 'bench/fw.mjs · documenso' },
  { label: 'Architecture', src: '/projects/kenwise/architecture.png', w: 3400, h: 1860, alt: 'Kenwise architecture: agents call the MCP server over stdio, which reads folder notes from the repo', url: 'docs/architecture.png' },
];

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-10 max-w-[640px]">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="serif text-[clamp(34px,4.2vw,52px)] leading-[1.02] tracking-[-0.01em]">{title}</h2>
      {sub && <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">{sub}</p>}
    </Reveal>
  );
}

function FeaturedProject({ p, shots, index }: { p: Featured; shots: Shot[]; index: number }) {
  return (
    <article id={p.slug} className="scroll-mt-20 border-t border-[var(--line)] py-16 first:border-t-0 first:pt-0">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="mono text-[13px] text-[var(--faint)]">{String(index + 1).padStart(2, '0')}</span>
          <span className="eyebrow">{p.kind}</span>
        </div>
        <div className="flex items-start gap-4">
          <Image src={p.icon} alt="" width={44} height={44} className="mt-1 h-11 w-11 rounded-xl" />
          <div>
            <h3 className="serif text-[clamp(38px,4.6vw,56px)] leading-none tracking-[-0.01em]">{p.name}</h3>
            <p className="mt-2 max-w-[720px] text-[18px] leading-snug text-[var(--ink)]/80">{p.tagline}</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-8 grid grid-cols-2 overflow-hidden rounded-[14px] border border-[var(--line)] lg:grid-cols-4">
        {p.metrics.map((m, i) => (
          <div key={m.label} className={`bg-white p-5 ${i > 0 ? 'border-l border-[var(--line)]' : ''} ${i === 2 ? 'max-lg:border-l-0 max-lg:border-t' : ''} ${i === 3 ? 'max-lg:border-t' : ''}`}>
            <div className="text-[clamp(26px,3vw,36px)] font-semibold tracking-[-0.03em]"><CountUp value={m.value} /></div>
            <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">{m.label}</p>
          </div>
        ))}
      </Reveal>

      <Reveal delay={0.05} className="mt-10"><Gallery shots={shots} /></Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="text-[16px] leading-relaxed text-[var(--muted)]">{p.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{p.badges.map((b) => <span key={b} className="chip"><Check size={12} className="text-[var(--green)]" />{b}</span>)}</div>
          <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s} name={s} />)}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.live && <a href={p.live.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{p.live.label}<ArrowUpRight size={15} /></a>}
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn"><GithubMark />Source</a>
            {p.extra && <a href={p.extra.href} target="_blank" rel="noopener noreferrer" className="btn">{p.extra.label}<ArrowUpRight size={15} /></a>}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow mb-4">What makes it interesting</p>
          <ul className="space-y-3.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[15px] leading-relaxed">
                <ArrowRight size={15} className="mt-[5px] shrink-0 text-[var(--accent)]" />
                <span className="text-[var(--ink)]/85">{h}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}

export const revalidate = 86400;

export default async function HomePage() {
  const [codemodDownloads, kenwiseDownloads] = await Promise.all([
    npmDownloads('prisma-v8-codemod', 2025),
    npmDownloads('kenwise', 625),
  ]);
  const kenwiseLive = { ...kenwise, metrics: kenwise.metrics.map((m) => (m.label.startsWith('npm downloads') ? { ...m, value: kenwiseDownloads.toLocaleString('en-US') } : m)) };
  return (
    <>
      {/* Intro */}
      <section id="top" className="mx-auto max-w-[1160px] px-5 pb-20 pt-16 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <p className="fade-up mono text-[13px] text-[var(--muted)]">Software engineer · Chennai, India</p>
            <h1 className="fade-up serif mt-5 text-[clamp(52px,8vw,96px)] leading-[0.95] tracking-[-0.02em]" style={{ animationDelay: '0.05s' }}>
              Hi, I&rsquo;m Jeeva.
            </h1>
            <div className="fade-up mt-8 max-w-[600px] space-y-4 text-[18px] leading-[1.65] text-[var(--ink)]/80" style={{ animationDelay: '0.1s' }}>
              <p>
                I build backend and AI systems, and I care most about the part that comes after the demo: tests, evals and numbers that show the thing actually works.
              </p>
              <p>
                Lately I&rsquo;ve shipped <a href="#lekt" className="link">Lekt</a>, a research feed that fact-checks its own AI summaries, and <a href="#kenwise" className="link">Kenwise</a>, an MCP tool that cut a coding agent&rsquo;s cost by 43%. I maintain <a href="#maintainer" className="link">prisma-v8-codemod</a>, a Prisma 7 → 8 migration tool on npm. I won first prize at the <a href="#hackathon" className="link">HCLTech hackathon</a>, and I&rsquo;ve had <a href="#open-source" className="link">pull requests merged</a> into Apache Polaris and ClickHouse.
              </p>
              <p>I&rsquo;m studying for an integrated M.Tech in Software Engineering at VIT Chennai (9.07 CGPA).</p>
            </div>
            <div className="fade-up mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium" style={{ animationDelay: '0.15s' }}>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-[var(--accent)]"><Mail size={16} />Email</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--accent)]"><GithubMark />GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--accent)]"><LinkedinMark />LinkedIn</a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--accent)]"><FileText size={16} />Resume</a>
            </div>
          </div>

          <aside className="fade-up lg:pt-14" style={{ animationDelay: '0.2s' }} aria-label="Recently">
            <p className="eyebrow mb-5">Recently</p>
            <ol className="relative border-l border-[var(--line)]">
              {recent.map((r) => (
                <li key={r.text} className="relative pb-6 pl-6 last:pb-0">
                  <span aria-hidden className="absolute -left-[4.5px] top-[7px] h-2 w-2 rounded-full bg-[var(--ink)] ring-4 ring-white" />
                  <p className="mono text-[12px] text-[var(--faint)]">{r.date}</p>
                  <a href={r.href} className="mt-0.5 block text-[15px] leading-snug hover:text-[var(--accent)]">{r.text}</a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-[1160px] scroll-mt-16 border-t border-[var(--line)] px-5 py-24">
        <SectionHead eyebrow="Selected work" title="Two projects I built end to end." sub="Both are public, tested and running. Every number comes from the repo's own evals and benchmarks." />
        <FeaturedProject p={lekt} shots={lektShots} index={0} />
        <FeaturedProject p={kenwiseLive} shots={kenwiseShots} index={1} />
      </section>

      <Hackathon />
      <OpenSource codemodDownloads={codemodDownloads} />

      <section id="more" className="border-y border-[var(--line)] bg-[var(--bg-soft)] py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <SectionHead eyebrow="More work" title="Other things I’ve built." sub="Smaller in scope: systems, computer vision and geospatial work." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <article className="card flex h-full flex-col overflow-hidden">
                  {p.image && (
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--line)] bg-[var(--bg-soft)]">
                      <Image src={p.image} alt="" fill sizes="(min-width:1024px) 360px, 100vw" className="object-cover transition-transform duration-500 hover:scale-[1.04]" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="eyebrow">{p.kind}</p>
                    <h3 className="mt-1.5 text-[20px] font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">{p.summary}</p>
                    <div className="mt-5 flex gap-5 border-t border-[var(--line)] pt-4">
                      {p.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="text-[18px] font-semibold tracking-tight">{m.value}</div>
                          <div className="text-[11px] leading-tight text-[var(--muted)]">{m.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <Tag key={s} name={s} />)}</div>
                    <div className="mt-auto flex gap-4 pt-5 text-[13px] font-medium">
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"><GithubMark size={14} />Code</a>
                      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">Live<ArrowUpRight size={13} /></a>}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-[1160px] scroll-mt-16 px-5 py-24">
        <SectionHead eyebrow="Experience" title="Where I’ve worked." />
        <div className="space-y-5">
          {experiences.map((e, i) => (
            <Reveal key={e.organization} delay={i * 0.06}>
              <article className="card grid gap-6 p-6 md:grid-cols-[220px_1fr_180px] md:p-8">
                <div>
                  <p className="mono text-[12px] text-[var(--muted)]">{e.period}</p>
                  <h3 className="mt-2 text-[18px] font-semibold leading-tight tracking-tight">{e.organization}</h3>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">{e.role}</p>
                  <p className="mt-1 flex items-center gap-1 text-[13px] text-[var(--faint)]"><MapPin size={12} />{e.location}</p>
                </div>
                <div>
                  <ul className="space-y-2.5">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-[var(--ink)]/85">
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />{pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">{e.stack.map((s) => <Tag key={s} name={s} />)}</div>
                </div>
                <div className="rounded-xl bg-[var(--bg-soft)] p-4 md:self-start">
                  <div className="text-[30px] font-semibold tracking-[-0.03em]"><CountUp value={e.stat.value} /></div>
                  <p className="text-[12px] leading-snug text-[var(--muted)]">{e.stat.label}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card h-full p-6 md:p-8">
              <p className="eyebrow mb-4 flex items-center gap-2"><GraduationCap size={14} />Education</p>
              <h3 className="text-[18px] font-semibold tracking-tight">{profile.education.degree}</h3>
              <p className="mt-1 text-[14px] text-[var(--muted)]">{profile.education.institution} · {profile.education.graduation}</p>
              <p className="mt-5 text-[36px] font-semibold tracking-[-0.03em]">9.07<span className="text-[18px] text-[var(--faint)]"> / 10 CGPA</span></p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="card h-full p-6 md:p-8">
              <p className="eyebrow mb-4 flex items-center gap-2"><Trophy size={14} />Recognition</p>
              <ul className="space-y-4">
                {achievements.map((a) => (
                  <li key={a.title} className="flex justify-between gap-4">
                    <div>
                      <p className="text-[15px] font-medium leading-snug">{a.title}</p>
                      <p className="text-[13px] text-[var(--muted)]">{a.detail}</p>
                    </div>
                    {a.year && <span className="mono shrink-0 text-[12px] text-[var(--faint)]">{a.year}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-16 border-y border-[var(--line)] bg-[var(--bg-soft)] py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <SectionHead eyebrow="Skills" title="What I work with." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((g, i) => (
              <Reveal key={g.heading} delay={i * 0.05}>
                <div className="card h-full p-5">
                  <p className="eyebrow mb-4">{g.heading}</p>
                  <ul className="space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-[15px]">
                        <span className="grid h-5 w-5 place-items-center text-[var(--ink)]">{Icon({ name: it, size: 16 }) ?? <span className="h-1.5 w-1.5 rounded-full bg-[var(--line-strong)]" />}</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-16 border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1160px] px-5 py-24">
          <Reveal>
            <p className="eyebrow mb-4">Contact</p>
            <h2 className="serif text-[clamp(44px,6vw,76px)] leading-none tracking-[-0.01em]">Say hello.</h2>
            <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-[var(--muted)]">
              I&rsquo;m always happy to talk about backend, AI infrastructure and developer tools. Email is the best way to reach me.
            </p>
            <a href={`mailto:${profile.email}`} className="link mt-8 inline-block text-[clamp(20px,2.6vw,30px)] font-medium">{profile.email}</a>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium text-[var(--muted)]">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--ink)]"><GithubMark />GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--ink)]"><LinkedinMark />LinkedIn</a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--ink)]"><FileText size={16} />Resume (PDF)</a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-3 px-5 py-8 text-[13px] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js; screenshots are from the projects themselves.</p>
          <p>
            Photos:{' '}
            {imageCredits.map((c, i) => (
              <span key={c.title}>{i > 0 && ' · '}<a className="underline decoration-[var(--line-strong)] underline-offset-2 hover:text-[var(--ink)]" href={c.url} target="_blank" rel="noopener noreferrer">{c.title}</a> ({c.licence})</span>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
