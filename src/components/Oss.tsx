import Image from 'next/image';
import { GitMerge, Star, ArrowUpRight } from 'lucide-react';
import { ossRepos, ossTotals } from '@/lib/projects';
import { Maintainer } from './Maintainer';
import { Reveal, CountUp } from './motion';

function DiffBar({ add, del }: { add: number; del: number }) {
  const total = add + del || 1;
  const g = Math.round((add / total) * 5);
  return (
    <span className="inline-flex gap-[2px]" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`h-2 w-2 rounded-[2px] ${i < g ? 'bg-[#1f883d]' : 'bg-[#cf222e]'}`} />
      ))}
    </span>
  );
}

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

export function OpenSource({ codemodDownloads }: { codemodDownloads: number }) {
  const t = ossTotals;
  const stats = [
    { v: String(t.prs), l: 'pull requests merged upstream' },
    { v: String(t.repos), l: 'maintainer teams that reviewed and merged' },
    { v: `${fmt(t.stars)}+`, l: 'combined GitHub stars' },
    { v: `+${t.add.toLocaleString('en-US')}`, l: `lines added · −${t.del} removed` },
  ];
  return (
    <section id="open-source" className="mx-auto max-w-[1160px] scroll-mt-16 px-5 py-24">
      <Reveal className="mb-12 max-w-[680px]">
        <p className="eyebrow mb-3">Open source</p>
        <h2 className="serif text-[clamp(34px,4.2vw,52px)] leading-[1.02] tracking-[-0.01em]">
          Tools I maintain, and code I&rsquo;ve contributed upstream.
        </h2>
      </Reveal>

      <Maintainer downloads={codemodDownloads} />

      <Reveal className="mb-8 mt-20 max-w-[680px] border-t border-[var(--line)] pt-14">
        <p className="eyebrow mb-3">Merged upstream</p>
        <h3 className="serif text-[clamp(28px,3.2vw,40px)] leading-[1.05] tracking-[-0.01em]">Contributions to other people&rsquo;s projects.</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">
          Features, fixes and docs that maintainers at Apache, ClickHouse and others reviewed and merged. Each one links to the pull request.
        </p>
      </Reveal>

      <Reveal className="mb-8 grid grid-cols-2 overflow-hidden rounded-[14px] border border-[var(--line)] lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.l} className={`bg-[var(--bg-soft)] p-5 ${i % 2 ? 'border-l border-[var(--line)]' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i > 1 ? 'max-lg:border-t' : ''}`}>
            <div className="text-[clamp(26px,3vw,36px)] font-semibold tracking-[-0.03em]"><CountUp value={s.v} /></div>
            <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">{s.l}</p>
          </div>
        ))}
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ossRepos.map((r, i) => (
          <Reveal key={r.repo} delay={(i % 3) * 0.06} className={r.prs.length > 2 ? 'lg:row-span-2' : ''}>
            <article className="card flex h-full flex-col p-5">
              <header className="flex items-center gap-3">
                <Image src={r.logo} alt="" width={36} height={36} className="h-9 w-9 rounded-lg border border-[var(--line)]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] text-[var(--muted)]">{r.org}</p>
                  <a href={`https://github.com/${r.repo}`} target="_blank" rel="noopener noreferrer" className="mono block truncate text-[14px] font-medium hover:text-[var(--accent)]">{r.repo}</a>
                </div>
                <span className="chip shrink-0"><Star size={12} className="fill-[#e3b341] text-[#e3b341]" />{fmt(r.stars)}</span>
              </header>
              <p className="mt-3 text-[13px] leading-relaxed text-[var(--muted)]">{r.blurb}</p>
              <ul className="mt-4 flex flex-1 flex-col gap-2.5 border-t border-[var(--line)] pt-4">
                {r.prs.map((p) => (
                  <li key={p.number}>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group -mx-2 flex gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-[var(--bg-soft)]">
                      <GitMerge size={16} className="mt-0.5 shrink-0 text-[#8250df]" aria-label="Merged" />
                      <span className="min-w-0">
                        <span className="block text-[14px] font-medium leading-snug">
                          {p.title}
                          <ArrowUpRight size={13} className="ml-1 inline opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                        <span className="mono mt-1 flex flex-wrap items-center gap-x-2 text-[11px] text-[var(--faint)]">
                          #{p.number}
                          <span className="text-[#1f883d]">+{p.add.toLocaleString('en-US')}</span>
                          <span className="text-[#cf222e]">−{p.del}</span>
                          <DiffBar add={p.add} del={p.del} />
                          <span>{p.files} files</span>
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
