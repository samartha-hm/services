import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { BUNDLES } from '../data/bundles';
import { FULL_RATE_GROUPS } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';

import PriceFlexTicket from './PriceFlexTicket';

const PACKAGE_INCLUDES = [
  'No payment needed to get a quote',
  'Clear scope & timeline before starting',
  '2 structured revision rounds',
  'Live preview before final handover',
];

export default function PricingSection() {
  const [showAllRates, setShowAllRates] = useState(false);

  return (
    <section
      id="pricing"
      className="border-b border-hairline bg-paper"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.6rem]">
              Bundles that save more than they cost.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Launch with a one-time package, or keep content, design and website care moving every
              month. Every bundle is priced in INR with the standalone value shown up front.
            </p>
          </div>

          <a
            href="#quote"
            className="btn-press inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[#C9C2B5] bg-white px-4 text-sm font-semibold text-ink hover:bg-stoneband sm:self-auto"
          >
            <span>Not sure yet? Get a free quote</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <PriceFlexTicket />

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {BUNDLES.map((bundle) => {
            const href = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumberRaw,
              bundle.enquiryMessage
            );
            const isFeatured = Boolean(bundle.featured);

            return (
              <article
                key={bundle.id}
                className={`flex min-w-0 flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  isFeatured ? 'order-first lg:order-none' : ''
                } ${
                  isFeatured
                    ? 'surface-dark border-2 border-forest-700 bg-forest-900 text-paper shadow-frame'
                    : 'border border-hairline bg-white text-ink'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 lg:min-h-[3.5rem]">
                    <h3
                      className={`font-display text-xl font-bold tracking-tight ${
                        isFeatured ? 'text-paper' : 'text-ink'
                      }`}
                    >
                      {bundle.name}
                    </h3>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isFeatured
                          ? 'bg-ochre-300 text-forest-950'
                          : 'bg-stoneband text-ink'
                      }`}
                    >
                      {bundle.tag}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span
                      className={`font-mono text-[2.15rem] font-bold leading-none tabular-nums tracking-tight ${
                        isFeatured ? 'text-paper' : 'text-ink'
                      }`}
                    >
                      {formatINR(bundle.price)}
                    </span>
                    {bundle.priceUnit && (
                      <span
                        className={`text-sm font-medium ${
                          isFeatured ? 'text-paper/70' : 'text-muted'
                        }`}
                      >
                        {bundle.priceUnit}
                      </span>
                    )}
                    {bundle.comparePrice && (
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isFeatured ? 'text-paper/70' : 'text-muted'
                        }`}
                      >
                        <span className="visually-hidden">Standalone value </span>
                        <s>{formatINR(bundle.comparePrice)}</s>
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-xs font-semibold ${
                      isFeatured ? 'text-ochre-200' : 'text-forest-700'
                    }`}
                  >
                    {bundle.savingsNote}
                  </p>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isFeatured ? 'text-paper/70' : 'text-muted'
                    }`}
                  >
                    {bundle.idealFor}
                  </p>

                  <ul
                    className={`mt-5 space-y-3 border-t pt-5 ${
                      isFeatured ? 'border-white/10' : 'border-hairline'
                    }`}
                  >
                    {bundle.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm ${
                          isFeatured ? 'text-paper/90' : 'text-ink'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-ochre-300' : 'text-forest-700'
                          }`}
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
                  className={`btn-press mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold ${
                    isFeatured
                      ? 'bg-ochre-300 text-forest-950 hover:bg-ochre-200'
                      : 'border border-[#C9C2B5] bg-white text-ink hover:bg-stoneband'
                  }`}
                >
                  <span>Get this bundle on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <ul className="mt-8 flex flex-col gap-2.5 rounded-2xl border border-hairline bg-white px-5 py-4 text-sm text-ink sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          {PACKAGE_INCLUDES.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl border border-hairline bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                Prefer an individual service?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                See exact starting rates for standalone websites, monthly social retainers, logos,
                reels and YouTube edits.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllRates((prev) => !prev)}
              aria-expanded={showAllRates}
              aria-controls="individual-rate-sheet"
              className="btn-press inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#C9C2B5] bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-stoneband sm:w-auto"
            >
              <span>{showAllRates ? 'Hide rate sheet' : 'View individual rates'}</span>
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

          <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-1.5 border-t border-hairline pt-4 text-xs leading-relaxed text-muted sm:grid-cols-2">
            {SITE_CONFIG.terms.map((term) => (
              <li key={term} className="flex items-start gap-2">
                <span
                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-muted/70"
                  aria-hidden="true"
                />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
