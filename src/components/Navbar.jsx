import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[#F8F7F3]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="visually-hidden inline-block bg-forest-700 px-4 py-2 text-sm font-medium text-white focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-ink hover:opacity-80 transition-opacity"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-forest-700 text-xs font-semibold tracking-tight text-white">
            {SITE_CONFIG.shortMark}
          </span>
          <span className="text-base font-semibold tracking-tight">{SITE_CONFIG.studioName}</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden sm:inline-flex min-h-[44px] items-center rounded-lg border border-forest-700 bg-forest-700 px-4 text-sm font-medium text-white transition-colors hover:bg-forest-800"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-hairline bg-white text-ink md:hidden"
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
          className="border-t border-hairline bg-[#F8F7F3] px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-stoneband"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
