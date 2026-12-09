import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { BUNDLES } from '../data/bundles';
import { FULL_RATE_GROUPS } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';

export default function PricingSection() {
  const [showAllRates, setShowAllRates] = useState(false);

  return (
    <section id="pricing" className="scroll-mt-20 border-b border-hairline bg-[#F1EFE9]">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Packages &amp; Pricing
          </h2>
          <p className="mt-2.5 text-base text-muted">
            Save when bundling services together, or start with a single deliverable below. Click
            any package to message directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BUNDLES.map((bundle) => {
            const href = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumberRaw,
              bundle.enquiryMessage
            );

            return (
              <article
                key={bundle.id}
                className={`flex min-w-0 flex-col justify-between rounded-xl bg-white p-6 sm:p-7 ${
                  bundle.featured
                    ? 'border-2 border-forest-700'
                    : 'border border-hairline'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold tracking-tight text-ink">{bundle.name}</h3>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold ${
                        bundle.featured
                          ? 'bg-forest-50 text-forest-700'
                          : 'bg-stoneband text-muted'
                      }`}
                    >
                      {bundle.tag}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-ink">
                      {formatINR(bundle.price)}
                    </span>
                    {bundle.priceUnit && (
                      <span className="text-sm font-medium text-muted">{bundle.priceUnit}</span>
                    )}
                    {bundle.comparePrice && (
                      <span className="font-mono text-xs tabular-nums text-muted">
                        <span className="visually-hidden">Standalone value </span>
                        <s>{formatINR(bundle.comparePrice)}</s>
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-forest-700">{bundle.savingsNote}</p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">{bundle.idealFor}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5">
                    {bundle.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest-700"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex w-full min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-colors ${
                    bundle.featured
                      ? 'bg-forest-700 text-white hover:bg-forest-800'
                      : 'border border-[#C9C4B8] bg-white text-ink hover:bg-stoneband'
                  }`}
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-hairline bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-bold text-ink">Prefer an individual service instead?</h3>
              <p className="mt-0.5 text-sm text-muted">
                See exact starting rates for standalone websites, monthly social retainers, logos,
                reels, and YouTube edits.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllRates((prev) => !prev)}
              aria-expanded={showAllRates}
              aria-controls="individual-rate-sheet"
              className="inline-flex w-full sm:w-auto shrink-0 min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#C9C4B8] bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-stoneband"
            >
              <span>{showAllRates ? 'Hide Rate Sheet' : 'View Individual Rates'}</span>
              {showAllRates ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {showAllRates && (
            <div
              id="individual-rate-sheet"
              className="mt-6 grid grid-cols-1 gap-8 border-t border-hairline pt-6 md:grid-cols-2"
            >
              {FULL_RATE_GROUPS.map((group) => (
                <div key={group.category} className="min-w-0">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-forest-700">
                    {group.category}
                  </h4>
                  <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-4 py-3 text-sm"
                      >
                        <div className="min-w-0">
                          <span className="block font-medium text-ink">{item.name}</span>
                          <span className="block text-xs text-muted">{item.detail}</span>
                        </div>
                        <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-ink">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-muted">
            {SITE_CONFIG.termsSummary}
          </p>
        </div>
      </div>
    </section>
  );
}
