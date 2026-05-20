import { benefits } from '../../data/benefits';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';

export function Benefits() {
  return (
    <section
      id="benefits"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 md:py-32"
    >
      <SectionTitle
        eyebrow="Benefits"
        title="Less screen. More context. Smarter assistance."
        align="left"
      />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {benefits.map((benefit, i) => (
          <ScrollReveal key={benefit.id} delay={i * 0.12}>
            <div className="group relative flex h-full flex-col rounded-3xl border border-white/8 bg-white/[0.02] p-8 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04] sm:p-10">
              <div className="flex items-baseline justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-glow-cyan">
                  <benefit.icon size={22} />
                </span>
                <span className="font-display text-4xl font-semibold tracking-tight text-white/90 sm:text-5xl">
                  {benefit.metric}
                </span>
              </div>
              <p className="mt-2 text-right text-xs uppercase tracking-[0.18em] text-white/35">
                {benefit.metricLabel}
              </p>

              <h3 className="mt-10 font-display text-2xl font-semibold text-white">
                {benefit.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/55">
                {benefit.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
