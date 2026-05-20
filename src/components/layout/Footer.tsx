import { Link } from 'react-router-dom';
import { navItems } from '../../data/navigation';

export function Footer() {
  const footerLinks = navItems.filter((i) => i.href !== '#top');

  return (
    <footer className="relative border-t border-white/10 bg-ink-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-16 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-2.5 font-display text-base font-semibold text-white">
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
              <span className="h-2 w-2 rounded-full bg-glow-cyan shadow-[0_0_12px_2px_rgba(95,232,255,0.7)]" />
            </span>
            AI Wearables Landing
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            A concept landing page about the future of wearable artificial
            intelligence.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {footerLinks.map((item) => (
              <li key={item.href}>
                {/* `/#id` works from any page: in-page scroll on the
                    landing page, navigate-then-scroll from legal pages */}
                <a
                  href={`/${item.href}`}
                  className="text-sm text-white/55 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/40">
            Built as a concept project for modern AI-powered wearable
            technology.
          </p>
          <div className="flex flex-col gap-3 text-xs text-white/40 sm:flex-row sm:items-center sm:gap-x-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>© 2026 AI Wearables Landing. All rights reserved.</span>
              <span className="text-white/20">·</span>
              <span>Version 1.0.0</span>
            </div>
            <div className="flex items-center gap-x-5">
              <Link
                to="/privacy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="transition-colors hover:text-white"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
