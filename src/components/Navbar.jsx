import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';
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
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project.`
  );

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);

      const probe = window.innerHeight * 0.38 + 64;
      let current = '';

      NAV_LINKS.forEach((link) => {
        const section = document.getElementById(link.href.slice(1));
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = link.href;
        }
      });

      setActiveHref(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-hairline bg-paper transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_10px_28px_-24px_rgba(18,26,20,0.55)]' : ''
      }`}
    >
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

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm transition-colors ${
                      isActive
                        ? 'bg-stoneband font-semibold text-ink'
                        : 'font-medium text-muted hover:bg-stoneband/70 hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#quote"
            className="btn-press hidden min-h-[44px] items-center gap-1.5 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800 sm:inline-flex"
          >
            <span>Get a free quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-press inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#D5CEC0] bg-white text-ink md:hidden"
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
          className="menu-in border-t border-hairline bg-paper px-5 pb-5 pt-2 sm:px-6 md:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[48px] items-center justify-between rounded-lg px-3 text-base transition-colors ${
                        isActive
                          ? 'bg-stoneband font-semibold text-ink'
                          : 'font-medium text-ink hover:bg-stoneband/70'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-forest-700" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex flex-col gap-2 border-t border-hairline pt-4 sm:hidden">
              <a
                href="#quote"
                onClick={() => setMenuOpen(false)}
                className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800"
              >
                <span>Get a free quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#C9C2B5] bg-white px-4 text-sm font-semibold text-ink hover:bg-stoneband"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
