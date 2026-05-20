import { useEffect, useState } from 'react';

interface DeviceImageProps {
  src: string;
  alt: string;
  /** Accent color used for the soft glow behind the product photo. */
  accent: string;
  /**
   * The currently selected device loads eagerly; the rest stay lazy
   * so they never compete with above-the-fold content.
   */
  priority?: boolean;
}

/**
 * Premium product-photo renderer for the Device Ecosystem.
 *
 * The goal is an *embedded product preview*, not a pasted screenshot:
 *
 * - an enlarged, heavily blurred copy of the same photo bleeds its
 *   own colors into the card so the image background and the card
 *   surface dissolve into each other (no visible square edge);
 * - a soft accent radial glow sits behind the device;
 * - the sharp device sits centered with generous air around it
 *   (`object-contain`, never harshly cropped);
 * - a restrained top/bottom gradient + vignette laid *over* the photo
 *   seats it into the dark card without darkening the device itself;
 * - if the file is missing / fails to load, a calm CSS placeholder
 *   orb is shown instead — no broken-image icon, no layout break.
 *
 * Dependency-free (no canvas / no R3F) so the section stays light.
 */
export function DeviceImage({
  src,
  alt,
  accent,
  priority = false,
}: DeviceImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Reset state whenever the source changes so a previously missing
  // image doesn't keep the placeholder for a valid one.
  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Accent radial glow behind the device */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] transition-opacity duration-700"
        style={{
          backgroundColor: `${accent}30`,
          opacity: failed ? 0.55 : loaded ? 0.9 : 0.4,
        }}
      />

      {failed ? (
        // Calm fallback placeholder (image missing or failed to load)
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            role="img"
            aria-label={`${alt} — preview image coming soon`}
            className="aspect-square w-[55%] max-w-[360px] rounded-full border border-white/10"
            style={{
              background: `radial-gradient(circle at 35% 30%, ${accent}55, transparent 65%)`,
            }}
          >
            <div className="h-full w-full rounded-full ring-1 ring-inset ring-white/5" />
          </div>
        </div>
      ) : (
        <>
          {/* Ambient bleed: blurred, scaled copy of the same photo so
              its background melts into the card (no hard edge). */}
          <img
            src={src}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full scale-150 object-cover opacity-40 blur-3xl saturate-150"
          />

          {/* Device photo fills the whole square edge-to-edge */}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </>
      )}

      {/* Overlay to seat the photo into the card — kept light so the
          device itself is never dimmed too much. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(3,4,10,0.55) 100%), linear-gradient(to bottom, rgba(3,4,10,0.45) 0%, transparent 22%, transparent 60%, rgba(3,4,10,0.8) 100%)',
        }}
      />
    </div>
  );
}
