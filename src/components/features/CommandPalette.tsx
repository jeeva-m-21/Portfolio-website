'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { buildSearchIndex } from '@/lib/search-index';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const items = useMemo(() => buildSearchIndex(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery('');
    router.push(href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      navigate(filtered[activeIndex].href);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search portfolio"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0b0c0e]/60 px-4 pt-[14vh]"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] bg-[var(--bg)] p-4 text-[var(--ink)]"
          >
            <div className="flex items-center justify-between gap-3 bg-[var(--surface)] px-3.5 py-2.5">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to project, experience, or page..."
                aria-label="Search query"
                className="w-full bg-transparent text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[13px] text-[var(--muted)] hover:text-[var(--ink)]"
              >
                Esc
              </button>
            </div>

            <ul className="mt-3 max-h-[340px] overflow-y-auto">
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-[15px] text-[var(--muted)]">
                  No matching entries.
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => navigate(item.href)}
                        className={`flex w-full items-baseline justify-between gap-4 px-3 py-2.5 text-left transition-colors duration-100 ${
                          active
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'text-[var(--ink)] hover:bg-[var(--surface)]'
                        }`}
                      >
                        <span className="truncate text-[15px] font-medium">
                          {item.title}
                        </span>
                        <span
                          className={`truncate text-[13px] ${
                            active ? 'text-[var(--accent-ink)]' : 'text-[var(--muted)]'
                          }`}
                        >
                          {item.subtitle}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
