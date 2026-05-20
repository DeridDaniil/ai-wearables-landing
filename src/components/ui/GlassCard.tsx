import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Adds the cyan hover glow + lift interaction. */
  interactive?: boolean;
}

export function GlassCard({
  children,
  className = '',
  interactive = false,
}: GlassCardProps) {
  return (
    <div
      className={`glass relative overflow-hidden rounded-3xl transition-all duration-500 ${
        interactive
          ? 'glow-ring hover:-translate-y-1.5 hover:bg-white/[0.06]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
