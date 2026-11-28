'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [mobileOpen, setMobileOpen] = useState(false);

  const openCommandPalette = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
  };

  return (
    <header
      className={
        isHome
          ? 'bg-[var(--dark)] text-[var(--dark-ink)]'
          : 'bg-[var(--bg)] text-[var(--ink)]'
      }
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 sm:px-8"
      >
        <Link
          href="/"
          className="text-[16px] font-medium tracking-[-0.01em] transition-opacity duration-150 hover:opacity-75"
        >
          Jeeva M
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] transition-opacity duration-150 ${
                  active
                    ? 'font-medium opacity-100 underline underline-offset-4'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className={`px-3.5 py-1.5 text-[14px] font-medium transition-transform duration-150 active:scale-[0.98] ${
              isHome
                ? 'bg-[var(--dark-surface)] text-[var(--dark-ink)] hover:bg-[#1f2228]'
                : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-strong)]'
            }`}
          >
            Search
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="p-2 md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          className={`px-6 pb-6 md:hidden ${
            isHome ? 'bg-[var(--dark)] text-[var(--dark-ink)]' : 'bg-[var(--bg)] text-[var(--ink)]'
          }`}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[16px] font-medium"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCommandPalette();
              }}
              className="w-fit bg-[var(--accent)] px-4 py-2 text-[15px] font-medium text-[var(--accent-ink)]"
            >
              Search
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
