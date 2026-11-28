'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60svh] max-w-[1440px] flex-col justify-center px-6 py-24 sm:px-8">
      <h1 className="text-[clamp(32px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-[46ch] text-[18px] text-[var(--muted)]">
        An unexpected error occurred while rendering this page.
      </p>
      <div className="mt-8">
        <button type="button" onClick={reset} className="qi-btn">
          Try again
        </button>
      </div>
    </div>
  );
}
