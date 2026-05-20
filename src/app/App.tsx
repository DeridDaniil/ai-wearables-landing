import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { LandingPage } from '../pages/LandingPage';
import { PrivacyPolicy } from '../pages/PrivacyPolicy';
import { TermsOfUse } from '../pages/TermsOfUse';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Single source of truth for scroll on route/hash change:
 * - if the location has a hash (e.g. arriving at `/#devices` from a
 *   legal page), scroll to that section once it has rendered;
 * - otherwise scroll to the top so legal pages don't inherit the
 *   landing scroll position.
 *
 * The fixed-header offset is handled by `scroll-margin-top` in CSS.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, '');
      // Wait a frame so the target route/section is mounted.
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'start',
          });
          return;
        }
        window.scrollTo(0, 0);
      }, 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, reduced]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfUse />} />
        {/* Unknown paths fall back to the landing page (single-page
            concept site — no separate 404 route needed). */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}
