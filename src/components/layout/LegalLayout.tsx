import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './Footer';

interface LegalLayoutProps {
  title: string;
  intro: string;
  children: ReactNode;
}

/**
 * Shared shell for the Privacy Policy / Terms of Use pages.
 * Dark, premium and readable — consistent with the landing page,
 * not a default white legal document.
 */
export function LegalLayout({ title, intro, children }: LegalLayoutProps) {
  return (
    <div className="relative min-h-screen bg-ink-900 text-white">
      {/* Minimal top bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-900/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-wide text-white"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
              <span className="h-2 w-2 rounded-full bg-glow-cyan shadow-[0_0_12px_2px_rgba(95,232,255,0.7)]" />
            </span>
            AI&nbsp;Wearables
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20 md:py-28">
        {/* Soft ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-24 -z-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-glow-blue/10 blur-[140px]"
        />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-glow-cyan">
            Legal
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60">
            {intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/45">
            <span>Effective Date: May 19, 2026</span>
            <span>Last Updated: May 19, 2026</span>
            <span>Version: 1.0.0</span>
          </div>

          <div className="legal-body mt-12 space-y-12 sm:mt-14 sm:space-y-16">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

/** Consistent section block for legal content. */
export function LegalSection({
  index,
  heading,
  children,
}: {
  index: number;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
        <span className="mr-3 text-white/35">{index}.</span>
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7 text-white/65">
        {children}
      </div>
    </section>
  );
}
