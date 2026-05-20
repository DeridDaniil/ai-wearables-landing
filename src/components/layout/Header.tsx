import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function Header() {
  const scrolled = useScrollProgress(40);
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Route-aware navigation:
   * - on the landing page (`/`): close the menu, then smooth-scroll
   *   to the section once the scroll-lock has been released;
   * - on a legal page (`/privacy`, `/terms`): navigate to `/#section`
   *   and let `ScrollManager` in App perform the scroll after the
   *   landing page has rendered.
   */
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setOpen(false);
    const id = href.replace(/^#/, '');

    if (location.pathname !== '/') {
      navigate(`/${href}`); // e.g. "/#devices" -> ScrollManager scrolls
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;
    // Wait for the scroll-lock cleanup (runs on the re-render after
    // setOpen) before scrolling, so the page can actually move.
    window.setTimeout(() => {
      el.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
      // Keep the URL hash in sync without triggering a second jump.
      history.replaceState(null, '', href);
    }, 60);
  };

  // Lock page scroll while the mobile menu is open so the background
  // doesn't slide behind the overlay.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-ink-900/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-wide text-white"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
            <span className="h-2 w-2 rounded-full bg-glow-cyan shadow-[0_0_12px_2px_rgba(95,232,255,0.7)]" />
          </span>
          AI&nbsp;Wearables
        </a>

        {/* Desktop nav — full row only on wide (xl) screens */}
        <ul className="hidden items-center gap-8 xl:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#devices"
            onClick={(e) => handleNavClick(e, '#devices')}
            className="hidden rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08] xl:inline-flex"
          >
            Explore
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white xl:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu + dimming backdrop */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop: darkens & blurs the page, click to close */}
            <motion.button
              key="nav-backdrop"
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 -z-10 h-screen w-full cursor-default bg-black/65 backdrop-blur-md xl:hidden"
            />
            <motion.div
              key="nav-sheet"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden border-y border-white/10 bg-ink-900/95 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl xl:hidden"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow-cyan/40 to-transparent"
              />
              <ul className="flex flex-col gap-1 px-5 py-4 sm:px-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block rounded-xl px-4 py-3 text-base text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#devices"
                  onClick={(e) => handleNavClick(e, '#devices')}
                  className="mt-2 block rounded-full bg-white px-4 py-3 text-center text-base font-medium text-ink-900"
                >
                  Explore
                </a>
              </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
