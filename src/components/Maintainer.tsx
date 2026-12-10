import Image from 'next/image';
import { ArrowUpRight, Download, Package, Wrench, Check, GitPullRequestArrow } from 'lucide-react';
import { codemod as c } from '@/lib/projects';
import { Reveal, CountUp } from './motion';
import { GithubMark, Icon } from './Icon';

function Code({ label, code, tone }: { label: string; code: string; tone: 'old' | 'new' }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--line)] bg-[#fbfbfc]">
      <div className="mono flex items-center justify-between border-b border-[var(--line)] px-4 py-2 text-[11px] text-[var(--faint)]">
        <span>{label}</span>
        <span className={tone === 'old' ? 'text-[#cf222e]' : 'text-[#1f883d]'}>{tone === 'old' ? '− removed' : '+ rewritten'}</span>
      </div>
      <pre className="mono overflow-x-auto px-4 py-3 text-[12px] leading-[1.7] text-[var(--ink)]/85"><code>{code}</code></pre>
    </div>
  );
}

export function Maintainer({ downloads }: { downloads: number }) {
  const stats = [{ value: downloads.toLocaleString('en-US'), label: 'npm downloads in the last 30 days' }, ...c.stats];
  return (
    <div id="maintainer" className="scroll-mt-20">
      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <span className="chip !border-[var(--ink)] !bg-[var(--ink)] !text-white"><Wrench size={12} />{c.role}</span>
          <span className="eyebrow">npm package · MIT · TypeScript AST</span>
        </div>
        <div className="mt-5 flex items-start gap-4">
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#cb3837] text-white"><Icon name="npm" size={24} /></span>
          <div>
            <h3 className="serif text-[clamp(32px,4vw,48px)] leading-none tracking-[-0.01em]"><span className="mono text-[0.72em] tracking-tight">{c.name}</span></h3>
            <p className="mt-2 max-w-[700px] text-[18px] leading-snug text-[var(--ink)]/80">{c.tagline}</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-8 grid grid-cols-2 overflow-hidden rounded-[14px] border border-[var(--line)] lg:grid-cols-4">
        {stats.map((m, i) => (
          <div key={m.label} className={`bg-white p-5 ${i % 2 ? 'border-l border-[var(--line)]' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i > 1 ? 'max-lg:border-t' : ''}`}>
            <div className="flex items-baseline gap-2 text-[clamp(26px,3vw,36px)] font-semibold tracking-[-0.03em]">
              <CountUp value={m.value} />
              {i === 0 && <Download size={18} className="text-[var(--faint)]" aria-hidden />}
            </div>
            <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">{m.label}</p>
          </div>
        ))}
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        <Reveal className="grid min-w-0 gap-3">
          <Code label="Prisma 7" code={c.before} tone="old" />
          <Code label="Prisma 8 · after npx prisma-v8-codemod --write" code={c.after} tone="new" />
        </Reveal>
        <Reveal delay={0.06}>
          <div className="frame">
            <div className="frame-bar"><i /><i /><i /><span className="mono ml-3 text-[11px] text-[var(--faint)]">npx prisma-v8-codemod src/ (dry run)</span></div>
            <Image src="/projects/prisma/demo.gif" alt="Terminal dry run of prisma-v8-codemod printing line-by-line diffs and a Manual Review Needed list" width={960} height={560} unoptimized className="h-auto w-full" />
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="text-[16px] leading-relaxed text-[var(--muted)]">{c.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={c.npm} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Package size={15} />View on npm<ArrowUpRight size={15} /></a>
            <a href={c.github} target="_blank" rel="noopener noreferrer" className="btn"><GithubMark />Source</a>
          </div>
          <a href={c.upstream.href} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-start gap-2.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)]">
            <GitPullRequestArrow size={16} className="mt-0.5 shrink-0 text-[#1f883d]" />
            <span className="link">{c.upstream.label}</span>
          </a>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="eyebrow mb-4">How I maintain it</p>
          <ul className="space-y-3">
            {c.practices.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-[var(--ink)]/85">
                <Check size={16} className="mt-[3px] shrink-0 text-[var(--green)]" />{p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
