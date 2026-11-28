import Link from 'next/link';
import { profile, imageCredits } from '@/lib/projects';

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1440px] px-6 pb-8 pt-[20svh] sm:px-8 sm:pt-[28svh]">
      <div className="grid grid-cols-1 gap-4 text-[15px] md:grid-cols-[1fr_auto_1fr] md:items-baseline">
        <p className="text-[var(--muted)]">
          Jeeva M · Software Development Engineer
        </p>

        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-[var(--ink)]">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="qi-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="qi-link"
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="qi-link">
            Email
          </a>
          <Link href="/resume.pdf" target="_blank" className="qi-link">
            Resume
          </Link>
        </nav>

        <p className="tabular-nums text-[var(--muted)] md:text-right">
          2026 · Chennai
        </p>
      </div>

      <p className="mt-8 max-w-[78ch] text-[14px] leading-relaxed text-[var(--muted)]">
        Pictures:{' '}
        {imageCredits.map((c, idx) => (
          <span key={c.title}>
            <a
              href={c.pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[var(--ink)]"
            >
              “{c.title}”
            </a>{' '}
            by {c.author},{' '}
            <a
              href={c.licenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[var(--ink)]"
            >
              {c.licence}
            </a>
            , via Wikimedia Commons
            {idx < imageCredits.length - 1 ? '; ' : '.'}
          </span>
        ))}
      </p>
    </footer>
  );
}
