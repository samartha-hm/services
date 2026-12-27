import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import BrandMark from './BrandMark';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#occasions', label: 'Occasions' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-md supports-[backdrop-filter]:bg-paper/85">
      <a
        href="#main-content"
        className="visually-hidden inline-block bg-forest-700 px-4 py-2 text-sm font-medium text-white focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={`${SITE_CONFIG.studioName} — back to top`}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-ink"
        >
          <BrandMark className="h-9 w-9" />
          <span className="font-display text-[1.35rem] font-bold leading-none tracking-tight">
            {SITE_CONFIG.brandPrimary}
            {SITE_CONFIG.brandSecondary && (
              <span className="ml-1.5 text-sm font-semibold tracking-normal text-muted">
                {SITE_CONFIG.brandSecondary}
              </span>
            )}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-4">
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:bg-stoneband/70 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#quote"
            className="btn-press hidden min-h-[44px] items-center gap-1.5 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800 sm:inline-flex"
          >
            <span>Build a quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#D5CEC0] bg-white text-ink md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-hairline bg-paper px-5 py-3 sm:px-6 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-stoneband"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#quote"
            onClick={() => setMenuOpen(false)}
            className="btn-press mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800 sm:hidden"
          >
            <span>Build a quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
