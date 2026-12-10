import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { profile, experiences, projects, skills, lekt, kenwise } from '@/lib/projects';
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
      knowsAbout: skills.flatMap((c) => c.items),
      hasOccupation: experiences.map((exp) => ({
        '@type': 'Role',
        roleName: exp.role,
        startDate: exp.period.split(' – ')[0],
        endDate: exp.period.split(' – ')[1],
        description: exp.points.join(' '),
        worksFor: { '@type': 'Organization', name: exp.organization },
      })),
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.jeeva.website/#projects',
      name: 'Selected Software Engineering Projects',
      itemListElement: [
        { title: lekt.name, summary: lekt.tagline, stack: lekt.stack, github: lekt.github, liveUrl: lekt.live?.href },
        { title: kenwise.name, summary: kenwise.tagline, stack: kenwise.stack, github: kenwise.github, liveUrl: kenwise.live?.href },
        ...projects.map((p) => ({ title: p.title, summary: p.summary, stack: p.stack, github: p.github, liveUrl: p.live })),
      ].map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'SoftwareSourceCode',
          name: item.title,
          description: item.summary,
          programmingLanguage: item.stack,
          codeRepository: item.github,
          url: item.liveUrl ?? item.github,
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
    'Software Development Engineer in Chennai. Creator of Lekt (verified AI paper feed) and Kenwise (MCP developer tool, -43% agent cost). Backend retrieval, LLM evals, and systems.',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI-readable resume" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-black focus:px-3 focus:py-2 focus:text-white">Skip to content</a>
        <Nav />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
