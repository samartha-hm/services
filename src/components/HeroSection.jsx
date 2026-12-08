import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

export default function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    "Hi! I came across your website and I'd like to discuss a project."
  );

  return (
    <section id="top" className="border-b border-hairline">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-700">
            Web Development · Social Media · Graphic Design · Video Editing
          </p>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
            We help businesses build, polish, and scale their online presence.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Whether you need a fast website that turns visitors into calls, consistent social media
            management, sharp brand graphics, or engaging video edits — we handle it all under one
            roof, without agency fluff.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-lg bg-forest-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
            </a>

            <a
              href="#services"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#C9C4B8] bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-stoneband"
            >
              <span>See Services &amp; Starting Prices</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">Scope</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              Websites, Social, Graphics &amp; Video
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">Pricing</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              Clear starting rates &amp; fixed monthly plans
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">Working Style</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              Direct WhatsApp &amp; phone communication
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
