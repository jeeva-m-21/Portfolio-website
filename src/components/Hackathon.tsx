import { Trophy, ArrowUpRight, FileJson, Boxes, Code2, FlaskConical, ShieldCheck, Hammer } from 'lucide-react';
import { hackathon as h } from '@/lib/projects';
import { Reveal, CountUp } from './motion';
import { GithubMark, Icon } from './Icon';

const agents = [
  { name: 'Architecture', icon: Boxes },
  { name: 'Code', icon: Code2 },
  { name: 'Test', icon: FlaskConical },
  { name: 'Quality', icon: ShieldCheck },
  { name: 'Build', icon: Hammer },
];

export function Hackathon() {
  return (
    <section id="hackathon" className="relative scroll-mt-16 overflow-hidden bg-[#0c0c0e] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#e3b341]/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1160px] gap-12 px-5 py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e3b341]/40 bg-[#e3b341]/10 px-3 py-1 text-[12px] font-medium text-[#f5d77a]">
            <Trophy size={14} /> {h.prize} · {h.date}
          </span>
          <h2 className="mt-5 text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.04] tracking-[-0.035em]">
            First Prize at the <span className="text-[#f5d77a]">HCLTech</span> Embedded Systems Hackathon.
          </h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-white/70">
            <span className="font-medium text-white">{h.project}</span>: {h.pitch}
          </p>
          <ul className="mt-6 space-y-3">
            {h.points.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/80">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#f5d77a]" />{p}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {h.stack.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[12px] text-white/75">
                <Icon name={s} size={12} />{s}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[12px] text-white/75">LangGraph</span>
          </div>
          <a href={h.github} target="_blank" rel="noopener noreferrer" className="btn mt-8 !border-white !bg-white !text-[#0c0c0e]">
            <GithubMark /> View ForgeMCU <ArrowUpRight size={15} />
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl backdrop-blur">
            <div className="mono mb-4 flex items-center justify-between text-[11px] text-white/45">
              <span>forgemcu · pipeline run</span>
              <span className="flex items-center gap-1.5 text-[#3fb950]"><span className="live-dot h-1.5 w-1.5 rounded-full bg-[#3fb950]" />governed by MCP</span>
            </div>
            <div className="mono flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-2.5 text-[12px] text-white/80">
              <FileJson size={14} className="text-[#f5d77a]" /> spec.json <span className="text-white/35">· target: esp32 · uart, i2c, ota</span>
            </div>
            <ol className="relative mt-3 space-y-2 pl-5">
              <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-[#f5d77a]/60 to-[#3fb950]/60" />
              {agents.map((a, i) => (
                <li key={a.name} className="relative">
                  <span aria-hidden className="absolute -left-[17px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#f5d77a]" />
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                    <a.icon size={15} className="text-white/70" />
                    <span className="text-[14px]">{a.name} agent</span>
                    <span className="ml-auto h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                      <span className="span-bar block h-full rounded-full bg-gradient-to-r from-[#f5d77a] to-[#3fb950]" style={{ animationDelay: `${0.2 + i * 0.18}s` }} />
                    </span>
                    <span className="mono text-[11px] text-[#3fb950]">✓</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mono mt-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
              {['firmware.c', 'tests/', 'quality.md', 'build.bin'].map((f) => (
                <span key={f} className="rounded-md border border-[#3fb950]/30 bg-[#3fb950]/10 px-2 py-1.5 text-center text-[#7ee2a0]">{f}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-[1160px] px-5 pb-24">
        <Reveal className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-white/10 lg:grid-cols-4">
          {h.stats.map((s, i) => (
            <div key={s.label} className={`p-5 ${i % 2 ? 'border-l border-white/10' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i > 1 ? 'max-lg:border-t' : ''}`}>
              <div className="text-[clamp(28px,3.2vw,40px)] font-semibold tracking-[-0.03em] text-white"><CountUp value={s.value} /></div>
              <p className="mt-1 text-[13px] leading-snug text-white/55">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
