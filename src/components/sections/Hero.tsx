import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Cinematic fullscreen hero.
 *
 * Video slot: place the final file at `public/videos/hero-bg.mp4`.
 * The video is designed so the right side carries the motion and the
 * left side stays calm for the text overlay. Until the file exists,
 * `onError` flips to a premium animated gradient fallback so the
 * section always looks complete.
 */
export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.16, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      {/* Layer 0 — premium animated fallback background.
          Always rendered; this is what the user sees when
          public/videos/hero-bg.mp4 is missing or fails to load. */}
      <div className="absolute inset-0 z-0 bg-ink-900">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_80%_20%,rgba(91,140,255,0.22),transparent_55%)]" />
        <div
          className={`absolute -right-32 top-1/4 h-[42rem] w-[42rem] rounded-full bg-glow-blue/20 blur-[140px] ${
            reduced ? '' : 'animate-glow-drift'
          }`}
        />
        <div
          className={`absolute -left-24 bottom-0 h-[34rem] w-[34rem] rounded-full bg-glow-violet/15 blur-[150px] ${
            reduced ? '' : 'animate-glow-drift'
          }`}
        />
        <div className="noise-overlay absolute inset-0 opacity-[0.05] mix-blend-soft-light" />
      </div>

      {/* Layer 10 — fullscreen background video (covers the whole
          section). Removed from the tree if it fails so the
          fallback below stays visible. */}
      {!videoFailed && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 z-10 h-full w-full object-cover"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      {/* Layer 20 — dark gradient overlays (darker on the left for
          text legibility). */}
      <div
        className="absolute inset-0 z-20"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 45%, rgba(0,0,0,0.18) 100%)',
        }}
      />
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/40" />
      {/* Mobile-only readability boost behind the text/buttons.
          Hidden from sm+ so the desktop hero is unchanged. */}
      <div
        className="absolute inset-0 z-20 sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(3,4,10,0.55) 0%, rgba(3,4,10,0.35) 40%, rgba(3,4,10,0.78) 100%)',
        }}
      />

      {/* Layer 30 — left-side text content */}
      <div className="relative z-30 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-glow-cyan backdrop-blur-md"
          >
            Next-generation AI devices
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            AI Wearables
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-xl font-medium text-glow-silver sm:text-2xl md:text-3xl"
          >
            Intelligence You Can Wear
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            Smart glasses, rings, watches and earbuds are turning artificial
            intelligence into a personal layer between you and the world.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#devices"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink-900 transition-all duration-300 hover:bg-glow-silver hover:shadow-[0_18px_50px_-20px_rgba(95,232,255,0.7)]"
            >
              Explore Devices
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07]"
            >
              See How It Works
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#intro"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-white/45"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={reduced ? {} : { y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
