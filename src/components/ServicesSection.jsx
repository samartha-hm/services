import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { CORE_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';
import ServicePreview from './ServicePreview';

const SHORT_LABELS = {
  web: 'Web',
  social: 'Social',
  design: 'Design',
  video: 'Video',
};

export default function ServicesSection({ onAddToQuote }) {
  const [activeId, setActiveId] = useState(CORE_SERVICES[0].id);
  const tabRefs = useRef({});

  const handleTabKeyDown = (event) => {
    const currentIndex = CORE_SERVICES.findIndex((service) => service.id === activeId);
    let nextIndex = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % CORE_SERVICES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + CORE_SERVICES.length) % CORE_SERVICES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = CORE_SERVICES.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const nextService = CORE_SERVICES[nextIndex];
    setActiveId(nextService.id);
    tabRefs.current[nextService.id]?.focus();
  };

  return (
    <section id="services" className="border-b border-hairline bg-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.6rem]">
              Four services. One accountable studio.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Skip the four-freelancer juggling act. Pick the single service you need today — or
              combine them into one clear plan with one point of contact.
            </p>
          </div>
          <a
            href="#pricing"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800 sm:self-auto"
          >
            <span>See bundles &amp; pricing</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="min-w-0 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Core services"
              onKeyDown={handleTabKeyDown}
              className="grid grid-cols-4 gap-2 lg:flex lg:flex-col lg:gap-1.5"
            >
              {CORE_SERVICES.map((service) => {
                const isActive = service.id === activeId;

                return (
                  <button
                    key={service.id}
                    ref={(node) => {
                      tabRefs.current[service.id] = node;
                    }}
                    id={`service-tab-${service.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`service-panel-${service.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(service.id)}
                    className={`group flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2.5 text-center transition-colors lg:min-h-[76px] lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-4 lg:py-3.5 lg:text-left ${
                      isActive
                        ? 'bg-forest-700 text-paper shadow-card'
                        : 'border border-hairline bg-white text-ink hover:border-[#C9C2B5] hover:bg-paper'
                    }`}
                  >
                    <span className="lg:hidden">
                      <span className="sr-only">{service.title}</span>
                      <span aria-hidden="true" className="block text-sm font-semibold">
                        {SHORT_LABELS[service.id]}
                      </span>
                    </span>

                    <span className="hidden min-w-0 lg:block">
                      <span className="block font-display text-lg font-bold leading-tight tracking-tight">
                        {service.title}
                      </span>
                      <span
                        className={`mt-1 block text-xs font-medium ${
                          isActive ? 'text-paper/70' : 'text-muted'
                        }`}
                      >
                        From{' '}
                        <span className="font-mono font-semibold tabular-nums">
                          {formatINR(service.startingPrice)}
                          {service.priceSuffix}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRight
                      className={`hidden h-4 w-4 shrink-0 lg:block ${
                        isActive
                          ? 'text-ochre-300'
                          : 'text-muted/60 transition-colors group-hover:text-ink'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 hidden border-t border-hairline pt-5 lg:block">
              <p className="text-sm font-semibold text-ink">Need more than one service?</p>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
                Add services to the quote builder and watch the running total update before you
                send it on WhatsApp.
              </p>
              <a
                href="#quote"
                className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
              >
                <span>Get a combined quote</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            {CORE_SERVICES.map((service) => {
              const isActive = service.id === activeId;
              const enquiryHref = buildWhatsAppUrl(
                SITE_CONFIG.whatsappNumberRaw,
                service.enquiryMessage
              );

              return (
                <div
                  key={isActive ? `${service.id}-active` : service.id}
                  id={`service-panel-${service.id}`}
                  role="tabpanel"
                  aria-labelledby={`service-tab-${service.id}`}
                  hidden={!isActive}
                  tabIndex={0}
                  className="panel-in min-w-0 rounded-2xl border border-hairline bg-white p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700 sm:p-6"
                >
                  <ServicePreview kind={service.id} large />

                  <div className="px-0.5 pt-5 sm:px-1 sm:pt-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <div className="min-w-0 max-w-xl">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                          {service.summary}
                        </p>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <span className="block text-xs font-medium text-muted">Starts at</span>
                        <span className="mt-0.5 block font-mono text-2xl font-bold tabular-nums tracking-tight text-ink">
                          {formatINR(service.startingPrice)}
                          {service.priceSuffix}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-hairline pt-5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-forest-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-col gap-4 border-t border-hairline pt-5 lg:flex-row lg:items-end lg:justify-between">
                      <p className="max-w-md text-xs leading-relaxed text-muted">
                        {service.rangeNote}
                      </p>

                      <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
                        <a
                          href="#quote"
                          onClick={() =>
                            onAddToQuote?.(service.quoteCategory, service.quotePreset)
                          }
                          className="btn-press inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-forest-700 px-5 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto"
                        >
                          Add to quote &amp; see total
                        </a>
                        <a
                          href={enquiryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#C9C2B5] bg-white px-5 text-sm font-semibold text-ink hover:bg-stoneband sm:w-auto"
                        >
                          <span>Enquire on WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-5">
              <p className="text-xs leading-relaxed text-muted">
                All prices are starting rates in INR. Custom scopes are welcome — build an estimate
                to see a running total, then we&apos;ll confirm the exact quote before work starts.
              </p>
              <a
                href={buildWhatsAppUrl(
                  SITE_CONFIG.whatsappNumberRaw,
                  "Hi! I'd like to see relevant samples for my industry before deciding on a service."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800 sm:min-h-0"
              >
                <span>Want samples before you decide? Ask on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
