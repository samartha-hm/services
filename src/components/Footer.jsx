import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';
import BrandMark from './BrandMark';

const FOOTER_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#story', label: 'Story' },
  { href: '#occasions', label: 'Occasions' },
  { href: '#quote', label: 'Build a quote' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const activeSocials = SITE_CONFIG.socialLinks.filter((item) => Boolean(item.url));
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project.`
  );

  return (
    <footer className="surface-dark border-t border-white/10 bg-forest-950 text-paper/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#top"
              aria-label={`${SITE_CONFIG.studioName} — back to top`}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-paper"
            >
              <BrandMark className="h-8 w-8" />
              <span className="font-display text-lg font-bold tracking-tight">
                {SITE_CONFIG.studioName}
              </span>
            </a>
            <p className="mt-1 text-sm leading-relaxed text-paper/75">{SITE_CONFIG.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-sm font-medium text-paper/75 underline-offset-4 transition-colors hover:text-paper hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {activeSocials.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-sm font-medium text-paper/75 underline-offset-4 transition-colors hover:text-paper hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-paper transition-colors hover:text-ochre-200"
            >
              <span className="font-mono tabular-nums">{SITE_CONFIG.whatsappDisplay}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-paper/70">WhatsApp &amp; direct calls</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.studioName}. All rights reserved.
          </span>
          <span>
            India &amp; worldwide, remote · Websites · Social · Design · Video · Events
          </span>
        </div>
      </div>
    </footer>
  );
}
