import { SITE_CONFIG } from '../data/siteConfig';

const FOOTER_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const activeSocials = SITE_CONFIG.socialLinks.filter((item) => Boolean(item.url));

  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5 text-ink">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-forest-700 text-xs font-semibold text-white">
            {SITE_CONFIG.shortMark}
          </span>
          <span className="font-semibold">{SITE_CONFIG.studioName}</span>
          <span className="text-muted">· {SITE_CONFIG.whatsappDisplay}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {link.label}
            </a>
          ))}
          {activeSocials.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {link.label}
            </a>
          ))}
          <span className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.studioName}
          </span>
        </div>
      </div>
    </footer>
  );
}
