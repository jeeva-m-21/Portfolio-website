import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60svh] max-w-[1440px] flex-col justify-center px-6 py-24 sm:px-8">
      <h1 className="text-[clamp(32px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
        Page not found
      </h1>
      <p className="mt-4 max-w-[46ch] text-[18px] text-[var(--muted)]">
        The route you requested does not exist on this site.
      </p>
      <div className="mt-8">
        <Link href="/" className="qi-btn">
          Return home
        </Link>
      </div>
    </div>
  );
}
