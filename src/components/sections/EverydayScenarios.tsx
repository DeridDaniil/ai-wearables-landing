import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { scenarios } from '../../data/scenarios';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1] as const;

// Below `lg` the layout is stacked (list above the card), so after a
// tap we bring the updated scenario card into view. Desktop keeps its
// sticky two-column behavior untouched.
const STACKED_MAX_WIDTH = 1024;

export function EverydayScenarios() {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];
  const ActiveIcon = active.icon;
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Only on an explicit user tap, never on initial render.
  const selectScenario = (id: string) => {
    setActiveId(id);
    if (
      typeof window !== 'undefined' &&
      window.innerWidth < STACKED_MAX_WIDTH
    ) {
      requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  };

  return (
    <section
      id="scenarios"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 md:py-32"
    >
      <SectionTitle
        eyebrow="Everyday Scenarios"
        title="AI wearables are designed for everyday moments."
      />

      <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch lg:gap-10">
        {/* Scenario list — fills the column height on desktop */}
        <ScrollReveal className="lg:h-full">
          <ul className="flex h-full flex-col justify-between gap-3">
            {scenarios.map((s) => {
              const isActive = s.id === activeId;
              return (
                <li key={s.id} className="lg:flex-1">
                  <button
                    type="button"
                    onClick={() => selectScenario(s.id)}
                    aria-pressed={isActive}
                    className={`group flex h-full w-full items-center gap-4 rounded-2xl border px-5 py-5 text-left transition-all duration-500 ${
                      isActive
                        ? 'border-glow-cyan/30 bg-white/[0.06]'
                        : 'border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-glow-cyan/30 text-glow-cyan'
                          : 'border-white/10 text-white/45 group-hover:text-white/70'
                      }`}
                    >
                      <s.icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display text-base font-medium transition-colors sm:text-lg ${
                          isActive ? 'text-white' : 'text-white/60'
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-white/40">
                        {s.devices.join(' · ')}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>

        {/* Active scenario dashboard — sticky + equal height on desktop */}
        <div ref={cardRef} className="scroll-mt-24 lg:sticky lg:top-28 lg:h-full">
          <div className="relative grid min-h-[440px] overflow-hidden rounded-3xl lg:h-full">
            <AnimatePresence initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="glass relative flex flex-col gap-6 rounded-3xl p-6 [grid-area:1/1] sm:gap-7 sm:p-9 lg:p-10"
              >
                {/* Single soft ambient glow */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-glow-blue/12 blur-[120px]" />

                {/* Header */}
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-glow-cyan">
                    <ActiveIcon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                    {active.description}
                  </p>
                </div>

                {/* AI insight — single quiet line, no box */}
                <p className="relative text-sm leading-relaxed text-white/75">
                  <span className="font-medium text-glow-cyan">
                    AI insight —{' '}
                  </span>
                  {active.aiInsight}
                </p>

                {/* Device chips */}
                <div className="relative flex flex-wrap gap-2">
                  {active.devices.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/65"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Compact Sense -> Understand -> Assist flow */}
                <div className="relative flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-white/70">
                  {active.steps.map((step, i) => (
                    <span key={step.label} className="flex items-center gap-2">
                      <span>{step.label}</span>
                      {i < active.steps.length - 1 && (
                        <span className="text-glow-cyan/50">→</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Metric + benefit */}
                <div className="relative mt-auto flex flex-col gap-3 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-display text-2xl font-semibold text-white">
                      {active.metricValue}
                    </span>
                    <span className="ml-2 text-xs uppercase tracking-[0.16em] text-white/45">
                      {active.metricLabel}
                    </span>
                  </div>
                  <p className="max-w-xs text-sm leading-relaxed text-white/50">
                    {active.benefit}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
