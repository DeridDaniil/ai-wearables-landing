import { useEffect, useState } from 'react';

/**
 * Returns true once the page has been scrolled past `threshold` pixels.
 * Used by the header to switch into its blurred/glass state.
 */
export function useScrollProgress(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
