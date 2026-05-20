import { Radio, BrainCircuit, Hand, RefreshCw } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { GlassCard } from '../ui/GlassCard';
import { ScrollReveal } from '../ui/ScrollReveal';

const cards = [
  {
    icon: Radio,
    title: 'Sense',
    text: 'Devices collect signals from the body and environment.',
  },
  {
    icon: BrainCircuit,
    title: 'Understand',
    text: 'AI interprets context, patterns, and personal data.',
  },
  {
    icon: Hand,
    title: 'Assist',
    text: 'The system gives useful help at the right moment.',
  },
  {
    icon: RefreshCw,
    title: 'Adapt',
    text: 'Wearables become more personal over time.',
  },
];

export function Intro() {
  return (
    <section
      id="intro"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 md:py-32"
    >
      {/* Soft background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <SectionTitle
        eyebrow="What Are AI Wearables?"
        title="AI is moving from your pocket to your body."
        description="AI wearables are intelligent devices worn on the body. They combine sensors, artificial intelligence, and real-time context to help people see, hear, track, understand, and act without constantly opening a screen."
      />

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <ScrollReveal key={card.title} delay={i * 0.1}>
            <GlassCard interactive className="h-full p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-glow-cyan">
                <card.icon size={22} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {card.text}
              </p>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
