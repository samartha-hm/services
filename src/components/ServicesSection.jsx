import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { CORE_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';
import ServicePreview from './ServicePreview';

export default function ServicesSection({ onAddToQuote }) {
  return (
    <section id="services" className="border-b border-hairline bg-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              One studio for all of it.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Skip the four-freelancer juggling act. Pick the single service you need today, or
              combine them into one clear plan.
            </p>
          </div>
          <a
            href="#pricing"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
          >
            <span>See bundles &amp; pricing</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_SERVICES.map((service) => {
            const enquiryHref = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumberRaw,
              service.enquiryMessage
            );

            return (
              <article
                key={service.id}
                className="flex min-w-0 flex-col rounded-2xl border border-hairline bg-white p-4 sm:p-5"
              >
                <ServicePreview kind={service.id} />

                <div className="flex flex-1 flex-col px-1 pb-1 pt-5 sm:px-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.summary}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="block text-[11px] font-medium text-muted">Starts at</span>
                      <span className="mt-0.5 block font-mono text-lg font-bold tabular-nums tracking-tight text-ink">
                        {formatINR(service.startingPrice)}
                        {service.priceSuffix}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-hairline pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-1 flex-col justify-end gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <span className="min-w-0 text-xs leading-relaxed text-muted">
                      {service.rangeNote}
                    </span>
                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
                      <a
                        href="#quote"
                        onClick={() =>
                          onAddToQuote?.(service.quoteCategory, service.quotePreset)
                        }
                        className="btn-press inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto"
                      >
                        Add to quote
                      </a>
                      <a
                        href={enquiryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-[#C9C2B5] bg-white px-4 text-sm font-semibold text-ink hover:bg-stoneband sm:w-auto"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted">
          All prices are starting rates in INR. Custom scopes are welcome — build an estimate to see
          a running total, then we&apos;ll confirm the exact quote before work starts.
        </p>
      </div>
    </section>
  );
}
