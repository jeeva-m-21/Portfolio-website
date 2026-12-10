/** Langfuse-style trace view, showing Lekt's real daily-ingest pipeline stages. Decorative. */
const spans = [
  { name: 'lekt.daily_ingest', start: 0, width: 100, depth: 0, ms: '06:00 UTC', color: 'var(--ink)' },
  { name: 'harvest · arXiv + HF + HN', start: 2, width: 18, depth: 1, ms: '1,363 papers', color: 'var(--blue)' },
  { name: 'admission_gate · OpenAlex', start: 21, width: 14, depth: 1, ms: '~960 admitted', color: 'var(--blue)' },
  { name: 'full_text · arxiv.org/html', start: 36, width: 16, depth: 1, ms: 'LaTeXML', color: 'var(--blue)' },
  { name: 'llm_card · evidence required', start: 53, width: 26, depth: 1, ms: 'p50 109 s', color: 'var(--accent)' },
  { name: 'grounding_verifier', start: 80, width: 14, depth: 2, ms: '95% pass', color: 'var(--green)' },
  { name: 'upsert · Postgres + pgvector', start: 94, width: 5, depth: 1, ms: '', color: 'var(--blue)' },
];

export function TracePanel() {
  return (
    <div className="frame mx-auto w-full max-w-[880px] text-left">
      <div className="frame-bar">
        <i /><i /><i />
        <span className="mono ml-3 text-[11px] text-[var(--faint)]">trace / lekt.daily_ingest</span>
        <span className="mono ml-auto flex items-center gap-1.5 text-[11px] text-[var(--green)]">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--green)]" /> live in production
        </span>
      </div>
      <div className="px-4 py-4 sm:px-6">
        <div className="mono mb-3 flex justify-between text-[10px] uppercase tracking-wider text-[var(--faint)]">
          <span>span</span><span>timeline</span>
        </div>
        <ul className="space-y-2.5">
          {spans.map((s, i) => (
            <li key={s.name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-center gap-4 sm:grid-cols-[minmax(0,260px)_1fr]">
              <div className="mono truncate text-[12px] text-[var(--ink)]" style={{ paddingLeft: s.depth * 14 }}>
                {s.depth > 0 && <span className="mr-1.5 text-[var(--line-strong)]">└</span>}
                {s.name}
              </div>
              <div className="relative h-5 rounded bg-[var(--bg-soft)]">
                <div
                  className="span-bar absolute top-0 flex h-5 items-center rounded px-2"
                  style={{ left: `${s.start}%`, width: `${s.width}%`, background: s.color, animationDelay: `${0.3 + i * 0.12}s`, minWidth: 6 }}
                >
                  <span className="mono hidden truncate text-[10px] text-white sm:block">{s.width > 12 ? s.ms : ''}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
