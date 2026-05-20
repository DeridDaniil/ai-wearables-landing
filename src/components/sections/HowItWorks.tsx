import { motion } from 'framer-motion';
import { User, Cpu, Brain, Lightbulb, Zap } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const steps = [
  {
    icon: User,
    title: 'Human',
    text: 'The user moves, speaks, works, trains, travels, or rests in the real world.',
  },
  {
    icon: Cpu,
    title: 'Sensors',
    text: 'Wearables collect signals through cameras, microphones, motion sensors, biometric sensors, and environmental data.',
  },
  {
    icon: Brain,
    title: 'AI Model',
    text: 'The AI system analyzes patterns, context, intent, and personal history.',
  },
  {
    icon: Lightbulb,
    title: 'Personal Insight',
    text: 'The user receives a meaningful recommendation, summary, warning, translation, or next step.',
  },
  {
    icon: Zap,
    title: 'Action',
    text: 'The wearable helps the user act faster, safer, and with less screen friction.',
  },
];

export function HowItWorks() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-ink-800 py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="How It Works"
          title="From human signal to intelligent action."
          description="Human → Sensors → AI Model → Personal Insight → Action"
        />

        <div className="relative mt-20">
          {/* Static track — vertical on mobile, horizontal (h-px) on desktop */}
          <div className="absolute left-[34px] top-0 h-full w-px bg-white/10 md:left-0 md:top-[34px] md:h-px md:w-full" />

          {/* Animated progress line — mobile: vertical, grows top→bottom */}
          <motion.div
            aria-hidden
            className="absolute left-[34px] top-0 h-full w-px origin-top bg-gradient-to-b from-glow-cyan via-glow-blue to-glow-violet md:hidden"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduced ? 0.5 : 1.6, ease: 'easeInOut' }}
          />

          {/* Animated progress line — desktop: horizontal h-px, grows left→right */}
          <motion.div
            aria-hidden
            className="absolute left-0 top-[34px] hidden h-px w-full origin-left bg-gradient-to-r from-glow-cyan via-glow-blue to-glow-violet md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduced ? 0.5 : 1.6, ease: 'easeInOut' }}
          />

          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  delay: reduced ? 0 : i * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex gap-5 md:flex-col md:gap-5"
              >
                <div className="relative shrink-0">
                  <span className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-white/10 bg-ink-900 text-glow-cyan">
                    <step.icon size={26} />
                    <span className="absolute -inset-1 -z-10 rounded-2xl bg-glow-blue/20 blur-md" />
                  </span>
                </div>
                <div className="pt-1">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {step.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
