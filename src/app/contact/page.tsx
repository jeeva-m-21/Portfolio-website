import type { Metadata } from 'next';
import Link from 'next/link';
import { profile } from '@/lib/projects';
import { HeroReveal, Reveal } from '@/components/features/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Direct contact channels for Jeeva M — email, GitHub, LinkedIn, and resume.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 sm:px-8 sm:pt-20">
      <HeroReveal>
        <h1 className="max-w-[18ch] text-[clamp(32px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
          Get in touch
        </h1>
        <p className="mt-5 max-w-[52ch] text-[18px] leading-[1.5] text-[var(--muted)]">
          Open to software engineering internships, backend roles, and AI infrastructure teams.
        </p>
      </HeroReveal>

      <Reveal delay={0.08}>
        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="bg-[var(--surface)] p-6">
              <p className="text-[14px] text-[var(--muted)]">Email</p>
              <a href={`mailto:${profile.email}`} className="qi-link mt-1 inline-block text-[20px] font-medium">
                {profile.email}
              </a>
            </div>

            <div className="bg-[var(--surface)] p-6">
              <p className="text-[14px] text-[var(--muted)]">GitHub</p>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="qi-link mt-1 inline-block text-[20px] font-medium"
              >
                github.com/jeeva-m-21
              </a>
            </div>

            <div className="bg-[var(--surface)] p-6">
              <p className="text-[14px] text-[var(--muted)]">LinkedIn</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="qi-link mt-1 inline-block text-[20px] font-medium"
              >
                linkedin.com/in/jeeva4772
              </a>
            </div>

            <div className="bg-[var(--surface)] p-6">
              <p className="text-[14px] text-[var(--muted)]">Resume</p>
              <Link href="/resume.pdf" target="_blank" className="qi-link mt-1 inline-block text-[20px] font-medium">
                Download PDF
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--surface)]">
              <img
                src="/images/parrys-chennai.jpg"
                alt="Parrys Corner in Chennai, India"
                width={1920}
                height={3226}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[14px] text-[var(--muted)]">
              {profile.location} · {profile.replyTime}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
