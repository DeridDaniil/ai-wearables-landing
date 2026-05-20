import { ScrollReveal } from './ScrollReveal';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionTitleProps) {
  const isCenter = align === 'center';

  return (
    <ScrollReveal
      className={`flex flex-col gap-5 ${
        isCenter ? 'items-center text-center' : 'items-start text-left'
      }`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-glow-cyan">
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-3xl text-balance font-display text-3xl font-semibold leading-[1.12] text-white sm:text-4xl md:text-5xl ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-balance text-base leading-relaxed text-white/60 sm:text-lg ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
