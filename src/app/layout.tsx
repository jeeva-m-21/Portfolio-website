import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SkipToContent } from '@/components/layout/SkipToContent';
import { CommandPalette } from '@/components/features/CommandPalette';
import { profile, workItems, experiences, proofColumns } from '@/lib/projects';
import '@/styles/globals.css';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.jeeva.website/#person',
      name: profile.name,
      jobTitle: profile.role,
      email: profile.email,
      url: 'https://www.jeeva.website',
      sameAs: [profile.github, profile.linkedin],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressCountry: 'IN',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: profile.education.institution,
      },
      knowsAbout: proofColumns.flatMap((c) => c.items),
      hasOccupation: experiences.map((exp) => ({
        '@type': 'Role',
        roleName: exp.role,
        startDate: exp.startDate,
        endDate: exp.endDate,
        description: exp.contributions.join(' '),
        worksFor: {
          '@type': 'Organization',
          name: exp.organization,
        },
      })),
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.jeeva.website/#projects',
      name: 'Selected Software Engineering Projects',
      itemListElement: workItems.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'SoftwareSourceCode',
          name: item.title,
          description: item.summary,
          programmingLanguage: item.stack,
          codeRepository: item.github,
          url: item.liveUrl ?? item.github,
          dateCreated: item.year,
        },
      })),
    },
  ],
};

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
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI-readable resume" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
