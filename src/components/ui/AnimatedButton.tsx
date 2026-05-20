import type { ReactNode } from 'react';

interface AnimatedButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
}

/**
 * Anchor-based CTA used across the page. Uses smooth in-page scrolling
 * via the global `scroll-behavior` and respects keyboard focus.
 */
export function AnimatedButton({
  href,
  children,
  variant = 'primary',
  className = '',
}: AnimatedButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glow-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900';

  const styles =
    variant === 'primary'
      ? 'bg-white text-ink-900 hover:bg-glow-silver hover:shadow-[0_18px_50px_-20px_rgba(95,232,255,0.7)]'
      : 'border border-white/15 bg-white/[0.03] text-white backdrop-blur-md hover:border-white/30 hover:bg-white/[0.07]';

  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}
