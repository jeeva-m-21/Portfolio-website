import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SkipToContent } from '@/components/layout/SkipToContent';
import { CommandPalette } from '@/components/features/CommandPalette';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Jeeva M — Software Development Engineer',
    template: '%s — Jeeva M',
  },
  description:
    'Software Development Engineer in Chennai building backend retrieval engines, MCP developer tools, and real-time systems.',
  metadataBase: new URL('https://www.jeeva.website'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@400,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <SkipToContent />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
