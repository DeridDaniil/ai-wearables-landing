import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function FutureInterface() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="future"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink-900"
    >
      {/* Abstract horizon glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className={`absolute bottom-[-22rem] left-1/2 h-[40rem] w-[80rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(91,140,255,0.35),transparent_60%)] blur-[60px] ${
            reduced ? '' : 'animate-glow-drift'
          }`}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-glow-cyan/40 to-transparent" />
        <div className="noise-overlay absolute inset-0 opacity-[0.04] mix-blend-soft-light" />
      </div>

      <div className="relative mx-auto w-full max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-28 md:py-32">
        <ScrollReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-glow-cyan">
            Future Interface
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="mt-8 text-balance font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-6xl">
            The next interface will not be a screen.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-2xl text-balance text-lg leading-relaxed text-white/60">
            It will be something you wear, hear, see and feel — a quiet layer
            of intelligence woven into everyday life.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <motion.a
            href="#devices"
            whileHover={reduced ? undefined : { y: -3 }}
            className="mt-12 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-ink-900 transition-all duration-300 hover:bg-glow-silver hover:shadow-[0_18px_50px_-20px_rgba(95,232,255,0.7)]"
          >
            Explore the Ecosystem
          </motion.a>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <a
            href="#top"
            className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-white/40 transition-colors hover:text-white/70"
          >
            <ArrowUp size={14} />
            Back to top
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
