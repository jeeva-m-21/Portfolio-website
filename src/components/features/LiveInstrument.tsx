'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';

interface Passage {
  id: string;
  title: string;
  denseRank: number;
  bm25Rank: number;
  trigramRank: number;
}

const PASSAGES: Passage[] = [
  { id: 'p1', title: 'Clause 4.2 · Per-conversation tenant isolation', denseRank: 1, bm25Rank: 3, trigramRank: 2 },
  { id: 'p2', title: 'Appendix B · pgvector HNSW index parameters', denseRank: 2, bm25Rank: 1, trigramRank: 4 },
  { id: 'p3', title: 'Section 7 · Cross-encoder BGE rerank threshold', denseRank: 3, bm25Rank: 4, trigramRank: 1 },
  { id: 'p4', title: 'Schedule A · Bedrock provider fallback contract', denseRank: 4, bm25Rank: 2, trigramRank: 3 },
];

export function LiveInstrument() {
  const [kParam, setKParam] = useState(60);
  const [useDense, setUseDense] = useState(true);
  const [useBm25, setUseBm25] = useState(true);
  const [useTrigram, setUseTrigram] = useState(true);

  const rankedPassages = useMemo(() => {
    return PASSAGES.map((p) => {
      let score = 0;
      if (useDense) score += 1 / (kParam + p.denseRank);
      if (useBm25) score += 1 / (kParam + p.bm25Rank);
      if (useTrigram) score += 1 / (kParam + p.trigramRank);
      return { ...p, score };
    }).sort((a, b) => b.score - a.score);
  }, [kParam, useDense, useBm25, useTrigram]);

  return (
    <div data-ui="instrument" className="bg-[var(--surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] font-medium text-[var(--ink)]">
          Hybrid RRF ranker
        </p>
        <span className="text-[14px] text-[var(--muted)]">
          Dense + BM25 + Trigram
        </span>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[14px]">
          <div className="flex flex-wrap gap-3">
            <label className="inline-flex items-center gap-2 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={useDense}
                onChange={(e) => setUseDense(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Dense
            </label>
            <label className="inline-flex items-center gap-2 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={useBm25}
                onChange={(e) => setUseBm25(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              BM25
            </label>
            <label className="inline-flex items-center gap-2 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={useTrigram}
                onChange={(e) => setUseTrigram(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Trigram
            </label>
          </div>

          <label className="flex items-center gap-2 text-[var(--muted)]">
            <span>k =</span>
            <span className="tabular-nums font-medium text-[var(--ink)]">{kParam}</span>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={kParam}
              onChange={(e) => setKParam(Number(e.target.value))}
              className="w-24 accent-[var(--accent)]"
            />
          </label>
        </div>

        <ul className="mt-4 space-y-2">
          {rankedPassages.map((p) => (
            <motion.li
              layout
              key={p.id}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="flex items-center justify-between gap-4 bg-[var(--bg)] px-3.5 py-2.5 text-[14px]"
            >
              <span className="truncate font-medium text-[var(--ink)]">{p.title}</span>
              <span className="tabular-nums text-[var(--muted)]">
                {p.score.toFixed(4)}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
