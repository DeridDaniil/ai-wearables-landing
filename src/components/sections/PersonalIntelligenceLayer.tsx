import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Fingerprint,
  Activity,
  Waves,
  Watch,
  Glasses,
  Headphones,
  CircleDot,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Personal Intelligence Layer — premium dark feature grid that sits
 * between "How It Works" and "Everyday Scenarios". Each card pairs a
 * short story with an abstract inline-SVG visualization so the section
 * reads like a dashboard rather than a list of bullet points.
 *
 * Motion strategy:
 *  - Entrance: ScrollReveal staggers the cards, then each card runs
 *    its own draw-in (pathLength, strokeDashoffset, counted number).
 *  - Continuous life: after entrance, each card keeps a subtle, unique
 *    loop tied to its meaning — readiness orbits, privacy scans, the
 *    latency curve carries a moving glow, the waveform pulses, and
 *    the device timeline trades signals between nodes.
 *  - All loops branch on `usePrefersReducedMotion()` and collapse to
 *    a static resting state when the user prefers reduced motion.
 *  - Only `transform`, `opacity`, SVG attrs (cx/cy/pathLength/stroke-
 *    dashoffset) animate — no infinite box-shadow / blur on hot paths.
 */
export function PersonalIntelligenceLayer() {
  return (
    <section
      id="intelligence-layer"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 md:py-32"
    >
      <SectionTitle
        eyebrow="Personal Intelligence Layer"
        title="A wearable system that understands context before you ask."
        description="Your glasses, ring, watch, earbuds and assistant work together to turn body signals, environment and routines into useful real-time guidance."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
        <ScrollReveal delay={0} className="sm:col-span-1 lg:col-span-2">
          <ReadinessCard />
        </ScrollReveal>
        <ScrollReveal delay={0.08} className="sm:col-span-1 lg:col-span-2">
          <PrivacyCard />
        </ScrollReveal>
        <ScrollReveal delay={0.16} className="sm:col-span-2 lg:col-span-2">
          <ContextLatencyCard />
        </ScrollReveal>
        <ScrollReveal delay={0.22} className="sm:col-span-2 lg:col-span-3">
          <BodySignalsCard />
        </ScrollReveal>
        <ScrollReveal delay={0.28} className="sm:col-span-2 lg:col-span-3">
          <ConnectedDevicesCard />
        </ScrollReveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Card shell                                  */
/* -------------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;

interface CardShellProps {
  children: React.ReactNode;
  className?: string;
  /** Optional ambient glow tint shown behind content; gently breathes. */
  ambient?: string;
}

function CardShell({ children, className = '', ambient }: CardShellProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      whileHover={reduced ? undefined : { y: -4, scale: 1.005 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] p-6 transition-[background-color,border-color,box-shadow] duration-500 hover:border-glow-cyan/30 hover:bg-white/[0.04] hover:shadow-[0_24px_60px_-32px_rgba(95,232,255,0.35)] sm:p-8 ${className}`}
    >
      {/* Ambient breathing glow — independent of hover, very low intensity */}
      {ambient && (
        <motion.span
          aria-hidden
          className={`pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full blur-3xl ${ambient}`}
          initial={{ opacity: 0.25 }}
          animate={reduced ? undefined : { opacity: [0.25, 0.45, 0.25] }}
          transition={
            reduced
              ? undefined
              : { duration: 7, ease: 'easeInOut', repeat: Infinity }
          }
        />
      )}

      {/* Hover-only accent — distinct layer, never animated in a loop */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-20%] h-56 w-56 rounded-full bg-glow-blue/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}

function CardEyebrow({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/45">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-glow-cyan">
        <Icon size={14} />
      </span>
      {label}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Local: count-up hook                            */
/* -------------------------------------------------------------------------- */

function useCountUp(target: number, durationMs: number, trigger: boolean) {
  const [value, setValue] = useState(trigger ? 0 : target);
  useEffect(() => {
    if (!trigger) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, durationMs]);
  return value;
}

/* -------------------------------------------------------------------------- */
/*                              Card 1 — Readiness                            */
/* -------------------------------------------------------------------------- */

// Pre-computed orbit points for r=60, center (80,80), starting at top
// (12 steps, evenly spaced around the circle). Closing back to start
// avoids a teleport on loop boundary.
const ORBIT = (() => {
  const steps = 12;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = -Math.PI / 2 + 2 * Math.PI * t;
    xs.push(80 + 60 * Math.cos(a));
    ys.push(80 + 60 * Math.sin(a));
  }
  return { xs, ys };
})();

function ReadinessCard() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const counted = useCountUp(86, 1400, inView && !reduced);
  const value = reduced ? 86 : counted;

  // Circumference for r=60 ≈ 376.99
  const C = 376.99;
  const progress = 0.86;

  return (
    <CardShell ambient="bg-glow-cyan/10">
      <div ref={ref}>
        <CardEyebrow icon={Sparkles} label="Morning clarity" />

        <div className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center">
          <svg
            aria-hidden
            viewBox="0 0 160 160"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="readiness-arc" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5FE8FF" />
                <stop offset="100%" stopColor="#5B8CFF" />
              </linearGradient>
            </defs>

            {/* Outer dashed ring — slow continuous rotation */}
            <motion.g
              animate={reduced ? undefined : { rotate: 360 }}
              transition={
                reduced
                  ? undefined
                  : { duration: 60, ease: 'linear', repeat: Infinity }
              }
              style={{ transformOrigin: '80px 80px' }}
            >
              <circle
                cx="80"
                cy="80"
                r="74"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
            </motion.g>

            {/* Mid track */}
            <circle
              cx="80"
              cy="80"
              r="60"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />

            {/* Progress arc — draws in on view, then breathes its opacity */}
            <motion.circle
              cx="80"
              cy="80"
              r="60"
              fill="none"
              stroke="url(#readiness-arc)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={C}
              initial={{
                strokeDashoffset: reduced ? C * (1 - progress) : C,
                opacity: 0.9,
              }}
              animate={
                inView
                  ? reduced
                    ? { strokeDashoffset: C * (1 - progress) }
                    : {
                        strokeDashoffset: C * (1 - progress),
                        opacity: [0.9, 1, 0.85, 1, 0.9],
                      }
                  : undefined
              }
              transition={{
                strokeDashoffset: { duration: reduced ? 0 : 1.4, ease: EASE, delay: 0.1 },
                opacity: reduced
                  ? { duration: 0 }
                  : { duration: 6, ease: 'easeInOut', repeat: Infinity, delay: 1.6 },
              }}
              transform="rotate(-90 80 80)"
            />

            {/* Orbiting dot — slowly traces the progress ring forever */}
            {!reduced && (
              <motion.circle
                r="3"
                fill="#5FE8FF"
                initial={{ cx: 80, cy: 20, opacity: 0 }}
                animate={
                  inView
                    ? { cx: ORBIT.xs, cy: ORBIT.ys, opacity: 1 }
                    : undefined
                }
                transition={{
                  cx: { duration: 18, ease: 'linear', repeat: Infinity, delay: 1.4 },
                  cy: { duration: 18, ease: 'linear', repeat: Infinity, delay: 1.4 },
                  opacity: { duration: 0.6, delay: 1.4 },
                }}
              />
            )}

            {/* Static tick at progress end (also resting position for reduced) */}
            <circle cx="80" cy="20" r="2" fill="#5FE8FF" opacity="0.5" />
          </svg>

          {/* Inner glow — gentle opacity breath */}
          <motion.span
            aria-hidden
            className="absolute h-24 w-24 rounded-full bg-glow-cyan/10 blur-2xl"
            animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
            transition={
              reduced
                ? undefined
                : { duration: 5, ease: 'easeInOut', repeat: Infinity }
            }
          />

          <motion.div
            className="relative flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <motion.span
              className="font-display text-5xl font-semibold tracking-tight text-white tabular-nums"
              animate={
                reduced
                  ? undefined
                  : {
                      textShadow: [
                        '0 0 0px rgba(95,232,255,0)',
                        '0 0 14px rgba(95,232,255,0.25)',
                        '0 0 0px rgba(95,232,255,0)',
                      ],
                    }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 5, ease: 'easeInOut', repeat: Infinity, delay: 2 }
              }
            >
              {value}
              <span className="text-2xl text-white/55">%</span>
            </motion.span>
            <span className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-white/40">
              Readiness
            </span>
          </motion.div>
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-white">
          Daily readiness, at a glance
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/55">
          Sleep, stress and recovery signals are translated into one simple
          readiness recommendation before the day starts.
        </p>
      </div>
    </CardShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Card 2 — Privacy                              */
/* -------------------------------------------------------------------------- */

function PrivacyCard() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <CardShell ambient="bg-glow-blue/10">
      <div ref={ref}>
        <CardEyebrow icon={Fingerprint} label="Secure by design" />

        <div className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center">
          {/* Three concentric privacy rings — staggered slow pulse */}
          {[
            { size: 160, opacity: 0.05, delay: 0 },
            { size: 128, opacity: 0.09, delay: 0.8 },
            { size: 96, opacity: 0.2, delay: 1.6, accent: true },
          ].map((r, i) => (
            <motion.span
              key={i}
              aria-hidden
              className={`absolute rounded-full border ${
                r.accent ? 'border-glow-cyan/25' : 'border-white/10'
              }`}
              style={{ width: r.size, height: r.size }}
              initial={{ opacity: r.opacity, scale: 1 }}
              animate={
                reduced
                  ? undefined
                  : {
                      scale: [1, 1.05, 1],
                      opacity: [r.opacity, r.opacity * 2, r.opacity],
                    }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 5,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      delay: r.delay,
                    }
              }
            />
          ))}

          {/* Inner glow */}
          <span
            aria-hidden
            className="absolute h-20 w-20 rounded-full bg-glow-blue/10 blur-2xl"
          />

          {/* Orbital indicator — tiny dot circling the fingerprint */}
          {!reduced && (
            <motion.span
              aria-hidden
              className="absolute h-1.5 w-1.5 rounded-full bg-glow-cyan shadow-[0_0_8px_1px_rgba(95,232,255,0.65)]"
              initial={{ x: 0, y: -38, opacity: 0 }}
              animate={
                inView
                  ? {
                      // 8-point orbit at r=38
                      x: [0, 27, 38, 27, 0, -27, -38, -27, 0],
                      y: [-38, -27, 0, 27, 38, 27, 0, -27, -38],
                      opacity: 1,
                    }
                  : undefined
              }
              transition={{
                x: { duration: 9, ease: 'linear', repeat: Infinity, delay: 0.8 },
                y: { duration: 9, ease: 'linear', repeat: Infinity, delay: 0.8 },
                opacity: { duration: 0.6, delay: 0.8 },
              }}
            />
          )}

          {/* Fingerprint plaque with gentle cyan glow pulse */}
          <motion.div
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-ink-900 text-glow-cyan"
            animate={
              reduced
                ? undefined
                : {
                    boxShadow: [
                      '0 0 0 0 rgba(95,232,255,0)',
                      '0 0 18px 2px rgba(95,232,255,0.28)',
                      '0 0 0 0 rgba(95,232,255,0)',
                    ],
                  }
            }
            transition={
              reduced
                ? undefined
                : { duration: 4.5, ease: 'easeInOut', repeat: Infinity }
            }
          >
            <Fingerprint size={26} strokeWidth={1.5} />
          </motion.div>
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-white">
          Privacy-first sensing
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/55">
          Sensitive signals stay understandable without making the interface
          feel invasive — encrypted, local where possible, transparent by
          default.
        </p>
      </div>
    </CardShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Card 3 — Context                              */
/* -------------------------------------------------------------------------- */

// Approximated samples along the latency curve (M0,55 → 240,12).
// 11 points so the moving dot traces a smooth descent.
const CTX_PTS = {
  cx: [0, 24, 48, 72, 96, 120, 144, 168, 192, 216, 240],
  cy: [55, 53, 49.5, 44, 38, 31, 26, 21, 17, 14, 12],
};

function ContextLatencyCard() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <CardShell ambient="bg-glow-cyan/10">
      <div ref={ref}>
        <CardEyebrow icon={Activity} label="Less screen checking" />

        <div className="relative mt-6 h-32">
          <div className="absolute inset-x-0 top-2 flex items-baseline justify-between">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
            >
              <div className="font-display text-3xl font-semibold tracking-tight text-white">
                210<span className="ml-1 text-base text-white/45">ms</span>
              </div>
              <div className="text-[0.65rem] uppercase tracking-[0.22em] text-white/40">
                Context latency
              </div>
            </motion.div>

            {/* −38% pill — gentle periodic breath */}
            <motion.span
              className="rounded-full border border-glow-cyan/20 bg-glow-cyan/5 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-glow-cyan"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                inView
                  ? reduced
                    ? { opacity: 1, scale: 1 }
                    : { opacity: [1, 0.75, 1], scale: [1, 1.03, 1] }
                  : undefined
              }
              transition={
                reduced
                  ? { duration: 0.5, ease: EASE, delay: 0.9 }
                  : {
                      duration: 4.5,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      delay: 1.8,
                    }
              }
            >
              −38%
            </motion.span>
          </div>

          <svg
            aria-hidden
            viewBox="0 0 240 80"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-16 w-full"
          >
            <defs>
              <linearGradient id="ctx-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5FE8FF" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#5FE8FF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ctx-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5B8CFF" />
                <stop offset="100%" stopColor="#5FE8FF" />
              </linearGradient>
            </defs>

            <line
              x1="0"
              y1="60"
              x2="240"
              y2="60"
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="2 4"
            />

            {/* Area fill */}
            <motion.path
              d="M0,55 C30,52 50,48 80,42 C110,36 130,28 160,22 C190,16 210,14 240,12 L240,80 L0,80 Z"
              fill="url(#ctx-fill)"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : undefined}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
            />
            {/* Curve — draws in, then breathes its opacity gently */}
            <motion.path
              d="M0,55 C30,52 50,48 80,42 C110,36 130,28 160,22 C190,16 210,14 240,12"
              fill="none"
              stroke="url(#ctx-stroke)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
              animate={
                inView
                  ? reduced
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 1, opacity: [1, 0.7, 1] }
                  : undefined
              }
              transition={{
                pathLength: { duration: reduced ? 0 : 1.4, ease: EASE, delay: 0.2 },
                opacity: reduced
                  ? { duration: 0.3, delay: 0.2 }
                  : { duration: 5, ease: 'easeInOut', repeat: Infinity, delay: 2 },
              }}
            />

            {/* Moving signal point — slides along the curve forever */}
            {!reduced && (
              <>
                <motion.circle
                  r="4"
                  fill="#5FE8FF"
                  opacity="0.25"
                  initial={{ cx: 0, cy: 55, opacity: 0 }}
                  animate={
                    inView
                      ? {
                          cx: CTX_PTS.cx,
                          cy: CTX_PTS.cy,
                          opacity: [0, 0.4, 0.4, 0.4, 0],
                        }
                      : undefined
                  }
                  transition={{
                    cx: { duration: 4.2, ease: 'easeInOut', repeat: Infinity, delay: 1.8 },
                    cy: { duration: 4.2, ease: 'easeInOut', repeat: Infinity, delay: 1.8 },
                    opacity: {
                      duration: 4.2,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      delay: 1.8,
                    },
                  }}
                />
                <motion.circle
                  r="2"
                  fill="#5FE8FF"
                  initial={{ cx: 0, cy: 55, opacity: 0 }}
                  animate={
                    inView
                      ? {
                          cx: CTX_PTS.cx,
                          cy: CTX_PTS.cy,
                          opacity: [0, 1, 1, 1, 0],
                        }
                      : undefined
                  }
                  transition={{
                    cx: { duration: 4.2, ease: 'easeInOut', repeat: Infinity, delay: 1.8 },
                    cy: { duration: 4.2, ease: 'easeInOut', repeat: Infinity, delay: 1.8 },
                    opacity: {
                      duration: 4.2,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      delay: 1.8,
                    },
                  }}
                />
              </>
            )}

            {/* Resting end-point dot */}
            <motion.circle
              cx="238"
              cy="12"
              r="3"
              fill="#5FE8FF"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.4, ease: EASE, delay: 1.5 }}
            />
          </svg>
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-white">
          Faster context, less friction
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/55">
          AI glasses and earbuds surface the right cue at the right moment,
          so the user does not constantly reach for a phone.
        </p>
      </div>
    </CardShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Card 4 — Body signals (wide)                         */
/* -------------------------------------------------------------------------- */

// Samples along the waveform path so the loop dot tracks the peaks.
const WAVE_PTS = {
  cx: [
    0, 40, 65, 75, 85, 95, 140, 165, 175, 185, 195, 240, 265, 275, 285, 295,
    340, 365, 375, 385, 400,
  ],
  cy: [
    90, 90, 60, 120, 50, 90, 90, 75, 100, 70, 90, 90, 55, 125, 45, 90, 90, 80,
    95, 82, 90,
  ],
};

function BodySignalsCard() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const wavePath =
    'M0,90 L40,90 L55,90 L65,60 L75,120 L85,50 L95,90 L120,90 L140,90 L155,90 L165,75 L175,100 L185,70 L195,90 L220,90 L240,90 L255,90 L265,55 L275,125 L285,45 L295,90 L320,90 L340,90 L355,90 L365,80 L375,95 L385,82 L400,90';

  return (
    <CardShell ambient="bg-glow-violet/10">
      <div
        ref={ref}
        className="grid gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-center sm:gap-8"
      >
        <div>
          <CardEyebrow icon={Waves} label="From raw data to guidance" />
          <h3 className="mt-5 font-display text-xl font-semibold text-white sm:text-2xl">
            Body signals, simplified
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Heart rate, movement, sleep and routine patterns become simple
            suggestions instead of overwhelming dashboards.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {['Heart rate', 'Movement', 'Sleep', 'Recovery'].map((tag, i) => (
              <motion.span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-white/55"
                initial={{ opacity: 0, y: 6 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: 0.3 + i * 0.08,
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Waveform visualization */}
        <div className="relative h-36 sm:h-40">
          <svg
            aria-hidden
            viewBox="0 0 400 160"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="wave-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5B8CFF" stopOpacity="0.2" />
                <stop offset="30%" stopColor="#5FE8FF" />
                <stop offset="70%" stopColor="#5B8CFF" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="wave-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5FE8FF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#5FE8FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[40, 80, 120].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="400"
                y2={y}
                stroke="rgba(255,255,255,0.04)"
              />
            ))}

            {/* Area fill */}
            <motion.path
              d={`${wavePath} L400,160 L0,160 Z`}
              fill="url(#wave-fill)"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: 1.0 }}
            />

            {/* Stroke — draws in, then breathes opacity gently */}
            <motion.path
              d={wavePath}
              fill="none"
              stroke="url(#wave-stroke)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
              animate={
                inView
                  ? reduced
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 1, opacity: [1, 0.7, 1] }
                  : undefined
              }
              transition={{
                pathLength: { duration: reduced ? 0 : 1.8, ease: EASE, delay: 0.2 },
                opacity: reduced
                  ? { duration: 0.3, delay: 0.2 }
                  : { duration: 6, ease: 'easeInOut', repeat: Infinity, delay: 2.4 },
              }}
            />

            {/* Moving signal dot — slides across the waveform forever */}
            {!reduced && (
              <>
                <motion.circle
                  r="5"
                  fill="#5FE8FF"
                  opacity="0.18"
                  initial={{ cx: 0, cy: 90, opacity: 0 }}
                  animate={
                    inView
                      ? { cx: WAVE_PTS.cx, cy: WAVE_PTS.cy, opacity: 0.25 }
                      : undefined
                  }
                  transition={{
                    cx: { duration: 7, ease: 'linear', repeat: Infinity, delay: 2.2 },
                    cy: { duration: 7, ease: 'linear', repeat: Infinity, delay: 2.2 },
                    opacity: { duration: 0.6, delay: 2.2 },
                  }}
                />
                <motion.circle
                  r="2.5"
                  fill="#5FE8FF"
                  initial={{ cx: 0, cy: 90, opacity: 0 }}
                  animate={
                    inView
                      ? { cx: WAVE_PTS.cx, cy: WAVE_PTS.cy, opacity: 1 }
                      : undefined
                  }
                  transition={{
                    cx: { duration: 7, ease: 'linear', repeat: Infinity, delay: 2.2 },
                    cy: { duration: 7, ease: 'linear', repeat: Infinity, delay: 2.2 },
                    opacity: { duration: 0.6, delay: 2.2 },
                  }}
                />
              </>
            )}
          </svg>

          {/* Floating metric chips — alternating soft glow */}
          <div className="absolute right-0 top-0 flex flex-col items-end gap-1.5">
            <motion.span
              className="rounded-full border border-white/10 bg-ink-900/80 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-white/55 backdrop-blur"
              initial={{ opacity: 0, x: 8 }}
              animate={
                inView
                  ? reduced
                    ? { opacity: 1, x: 0 }
                    : { opacity: [1, 0.6, 1], x: 0 }
                  : undefined
              }
              transition={
                reduced
                  ? { duration: 0.5, ease: EASE, delay: 1.4 }
                  : {
                      opacity: {
                        duration: 4,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        delay: 1.8,
                      },
                      x: { duration: 0.5, ease: EASE, delay: 1.4 },
                    }
              }
            >
              72 bpm
            </motion.span>
            <motion.span
              className="rounded-full border border-glow-cyan/20 bg-glow-cyan/10 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-glow-cyan backdrop-blur"
              initial={{ opacity: 0, x: 8 }}
              animate={
                inView
                  ? reduced
                    ? { opacity: 1, x: 0 }
                    : { opacity: [0.6, 1, 0.6], x: 0 }
                  : undefined
              }
              transition={
                reduced
                  ? { duration: 0.5, ease: EASE, delay: 1.7 }
                  : {
                      opacity: {
                        duration: 4,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        delay: 3.8,
                      },
                      x: { duration: 0.5, ease: EASE, delay: 1.7 },
                    }
              }
            >
              calm
            </motion.span>
          </div>
        </div>
      </div>
    </CardShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Card 5 — Connected devices (wide)                      */
/* -------------------------------------------------------------------------- */

const devices: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'glasses', label: 'Glasses', icon: Glasses },
  { id: 'earbuds', label: 'Earbuds', icon: Headphones },
  { id: 'watch', label: 'Watch', icon: Watch },
  { id: 'ring', label: 'Ring', icon: CircleDot },
  { id: 'assistant', label: 'Assistant', icon: Sparkles },
];

function ConnectedDevicesCard() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <CardShell ambient="bg-glow-blue/10">
      <div
        ref={ref}
        className="grid gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-center sm:gap-8"
      >
        <div>
          <CardEyebrow icon={Sparkles} label="One connected layer" />
          <h3 className="mt-5 font-display text-xl font-semibold text-white sm:text-2xl">
            Devices working together
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Ring, watch, glasses, earbuds and assistant share context to
            create a smoother personal AI experience — no manual handoffs.
          </p>
        </div>

        {/* Device timeline / network */}
        <div className="relative">
          {/* Connecting line */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-4 right-4 top-[22px] h-px overflow-hidden max-[399px]:left-3 max-[399px]:right-3 max-[399px]:top-[18px] sm:left-5 sm:right-5 sm:top-6"
          >
            <motion.span
              className="absolute inset-0 origin-left bg-gradient-to-r from-transparent via-glow-cyan/30 to-transparent"
              initial={{ scaleX: reduced ? 1 : 0 }}
              animate={inView ? { scaleX: 1 } : undefined}
              transition={{ duration: reduced ? 0 : 1.1, ease: EASE, delay: 0.2 }}
            />
            {/* Forward signal pulse — runs left→right forever */}
            {!reduced && (
              <motion.span
                className="absolute top-1/2 h-1 w-10 -translate-y-1/2 rounded-full bg-glow-cyan/80 blur-[2px]"
                initial={{ left: '-15%', opacity: 0 }}
                animate={
                  inView
                    ? { left: ['-15%', '110%'], opacity: [0, 0.9, 0] }
                    : undefined
                }
                transition={{
                  duration: 3.2,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  delay: 1.4,
                }}
              />
            )}
            {/* Counter signal pulse — softer, right→left, offset phase */}
            {!reduced && (
              <motion.span
                className="absolute top-1/2 h-px w-8 -translate-y-1/2 rounded-full bg-glow-blue/70"
                initial={{ left: '110%', opacity: 0 }}
                animate={
                  inView
                    ? { left: ['110%', '-15%'], opacity: [0, 0.6, 0] }
                    : undefined
                }
                transition={{
                  duration: 4.4,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatDelay: 2.2,
                  delay: 3.2,
                }}
              />
            )}
          </div>

          <ul className="relative flex items-start justify-between gap-1 max-[399px]:gap-0.5 sm:gap-2">
            {devices.map((d, i) => {
              const Icon = d.icon;
              const isActive = i === 2;
              // Stagger node breath so they ping in sequence outward
              // from the center (Watch → Earbuds/Ring → Glasses/Assistant).
              const distance = Math.abs(i - 2);
              const breathDelay = 1.6 + distance * 0.55;
              return (
                <motion.li
                  key={d.id}
                  className="flex flex-col items-center gap-2"
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={
                    inView ? { opacity: 1, y: 0, scale: 1 } : undefined
                  }
                  transition={{
                    duration: 0.55,
                    ease: EASE,
                    delay: 0.5 + i * 0.12,
                  }}
                >
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border bg-ink-900 transition-colors max-[399px]:h-9 max-[399px]:w-9 sm:h-12 sm:w-12 ${
                      isActive
                        ? 'border-glow-cyan/50 text-glow-cyan'
                        : 'border-white/10 text-white/70'
                    }`}
                  >
                    {/* Soft node breath — every node, staggered outward */}
                    {!reduced && (
                      <motion.span
                        aria-hidden
                        className={`absolute inset-0 rounded-full ${
                          isActive ? 'bg-glow-cyan/15' : 'bg-white/5'
                        }`}
                        animate={{ opacity: [0, 0.8, 0] }}
                        transition={{
                          duration: 2.6,
                          ease: 'easeInOut',
                          repeat: Infinity,
                          repeatDelay: 2.8,
                          delay: breathDelay,
                        }}
                      />
                    )}

                    <Icon
                      className="h-[18px] w-[18px] max-[399px]:h-4 max-[399px]:w-4"
                      strokeWidth={1.5}
                    />

                    {isActive && (
                      <>
                        <span
                          aria-hidden
                          className="absolute -inset-1.5 rounded-full border border-glow-cyan/30"
                        />
                        {!reduced && (
                          <motion.span
                            aria-hidden
                            className="absolute -inset-1.5 rounded-full border border-glow-cyan/40"
                            initial={{ opacity: 0, scale: 1 }}
                            animate={
                              inView
                                ? {
                                    opacity: [0, 0.6, 0],
                                    scale: [1, 1.45, 1.55],
                                  }
                                : undefined
                            }
                            transition={{
                              duration: 3.2,
                              ease: 'easeOut',
                              repeat: Infinity,
                              repeatDelay: 0.6,
                              delay: 1.4,
                            }}
                          />
                        )}
                      </>
                    )}
                  </span>
                  <span className="text-[0.6rem] uppercase tracking-[0.18em] text-white/45 max-[399px]:text-[0.5rem] max-[399px]:tracking-[0.05em] sm:text-[0.65rem]">
                    {d.label}
                  </span>
                </motion.li>
              );
            })}
          </ul>

          {/* Shared-context chip */}
          <motion.div
            className="mt-5 flex justify-center"
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, ease: EASE, delay: 1.3 }}
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-white/55 max-[399px]:gap-1.5 max-[399px]:px-2.5 max-[399px]:text-[0.55rem] max-[399px]:tracking-[0.1em]">
              <motion.span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-glow-cyan shadow-[0_0_8px_1px_rgba(95,232,255,0.7)]"
                animate={reduced ? undefined : { opacity: [1, 0.35, 1] }}
                transition={
                  reduced
                    ? undefined
                    : { duration: 2.4, ease: 'easeInOut', repeat: Infinity }
                }
              />
              <span className="max-[399px]:hidden">
                Shared context · real-time
              </span>
              <span className="hidden max-[399px]:inline">
                Shared context
              </span>
            </span>
          </motion.div>
        </div>
      </div>
    </CardShell>
  );
}
