import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { devices } from '../../data/devices';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { DeviceImage } from '../ui/DeviceImage';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

// Below the `lg` breakpoint the section is single-column (stacked):
// the preview sits above the list, so after a tap we gently bring the
// updated preview back into view. Two-column layouts don't need this.
const STACKED_MAX_WIDTH = 1024;

const accent: Record<string, string> = {
  glasses: '#5FE8FF',
  rings: '#A78BFA',
  watches: '#5B8CFF',
  earbuds: '#7DD3FC',
  assistants: '#C4B5FD',
};

// Calm, premium easing shared across every transition in this section.
const EASE = [0.22, 1, 0.36, 1] as const;

export function DeviceEcosystem() {
  const [activeId, setActiveId] = useState(devices[0].id);
  const active = devices.find((d) => d.id === activeId) ?? devices[0];
  const reduced = usePrefersReducedMotion();
  const previewRef = useRef<HTMLDivElement>(null);

  // Only runs on an explicit user tap, never on initial render.
  const selectDevice = (id: string) => {
    setActiveId(id);
    if (
      typeof window !== 'undefined' &&
      window.innerWidth < STACKED_MAX_WIDTH
    ) {
      requestAnimationFrame(() => {
        previewRef.current?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  };

  return (
    <section
      id="devices"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 md:py-32"
    >
      <SectionTitle
        eyebrow="Device Ecosystem"
        title="A new ecosystem of intelligent devices."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-stretch">
        {/* Featured showcase — the Canvas mounts once and is never
            remounted on selection (no jump-cut). */}
        <ScrollReveal>
          <div
            ref={previewRef}
            className="glass relative flex h-[420px] scroll-mt-24 flex-col overflow-hidden rounded-3xl sm:h-[500px] lg:h-full lg:min-h-[520px]"
          >
            {/* Soft accent wash that crossfades with the active color */}
            <AnimatePresence>
              <motion.div
                key={`wash-${active.id}`}
                aria-hidden
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                style={{
                  background: `radial-gradient(120% 110% at 70% 35%, ${accent[active.id]}22, transparent 60%)`,
                }}
              />
            </AnimatePresence>

            {/* Product photo crossfade: the exiting image stays
                mounted while the new one fades/scales in, so there is
                never an empty frame or a height jump. */}
            <div className="absolute inset-0">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <DeviceImage
                    src={active.image}
                    alt={`${active.name} product preview`}
                    accent={accent[active.id]}
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Fixed-height caption area => no layout shift; old and
                new content crossfade (overlapping, no empty frame). */}
            <div className="relative mt-auto min-h-[150px] p-7">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  className="absolute inset-x-7 bottom-7"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/55">
                    Live preview · {active.name}
                  </span>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>

        {/* Selectable device list */}
        <div className="flex flex-col gap-4">
          {devices.map((device, i) => {
            const isActive = device.id === activeId;
            return (
              <ScrollReveal key={device.id} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => selectDevice(device.id)}
                  aria-pressed={isActive}
                  className={`group relative w-full rounded-3xl border p-6 text-left transition-[background-color,border-color,box-shadow] duration-500 ${
                    isActive
                      ? 'border-glow-cyan/30 bg-white/[0.06] shadow-[0_0_0_1px_rgba(95,232,255,0.12),0_24px_60px_-28px_rgba(91,140,255,0.5)]'
                      : 'border-white/8 bg-white/[0.02] shadow-none hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="relative flex items-start gap-4">
                    <span
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-colors duration-500"
                      style={{
                        color: isActive
                          ? accent[device.id]
                          : 'rgba(255,255,255,0.45)',
                      }}
                    >
                      <device.icon size={22} />
                    </span>
                    <div className="min-w-0">
                      <h3
                        className="font-display text-lg font-semibold transition-colors duration-500"
                        style={{
                          color: isActive
                            ? '#ffffff'
                            : 'rgba(255,255,255,0.7)',
                        }}
                      >
                        {device.name}
                      </h3>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.55, ease: EASE }}
                            className="mt-4 flex flex-wrap gap-2 overflow-hidden"
                          >
                            {device.functions.map((fn, fi) => (
                              <motion.li
                                key={fn}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.45,
                                  delay: 0.08 + fi * 0.05,
                                  ease: EASE,
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/65"
                              >
                                <Check size={12} className="text-glow-cyan" />
                                {fn}
                              </motion.li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
