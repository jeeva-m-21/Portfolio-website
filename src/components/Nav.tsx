'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/lib/projects';
import { GithubMark } from './Icon';

const links = [
  ['Projects', '#projects'],
  ['Open source', '#open-source'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-colors ${scrolled ? 'border-b border-[var(--line)] bg-white/95 backdrop-blur-md' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-[var(--ink)] text-[12px] text-white">J</span>
          Jeeva M
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="rounded-md px-3 py-1.5 text-[14px] text-[var(--muted)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--ink)]">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-9 w-9 place-items-center rounded-md text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--ink)]">
            <GithubMark size={18} />
          </a>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !h-9">Resume</a>
        </div>
      </div>
    </header>
  );
}
