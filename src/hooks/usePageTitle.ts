import { useEffect } from 'react';

/**
 * Lightweight per-page document title (no SEO library needed).
 * Restores the previous title on unmount so SPA navigation stays clean.
 */
export function usePageTitle(title: string): void {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
