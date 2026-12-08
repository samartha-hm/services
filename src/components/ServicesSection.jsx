import { ArrowUpRight, Check, Film, Globe, PenTool, Share2 } from 'lucide-react';
import { CORE_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';

const PILLAR_ICONS = {
  web: Globe,
  social: Share2,
  design: PenTool,
  video: Film,
};

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">What we do</h2>
          <p className="mt-2.5 text-base text-muted">
            Pick a single service when you need something specific, or combine them for a full
            launch.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_SERVICES.map((service) => {
            const Icon = PILLAR_ICONS[service.id] || Globe;
            const enquiryHref = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumberRaw,
              service.enquiryMessage
            );

            return (
              <article
                key={service.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-hairline bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-mono text-xs text-muted">{service.number}</span>
                        <h3 className="text-lg font-bold tracking-tight text-ink">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block text-xs text-muted">Starts at</span>
                      <span className="font-mono text-base font-semibold tabular-nums text-ink">
                        {formatINR(service.startingPrice)}
                        {service.priceSuffix}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">{service.summary}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5">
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
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-hairline pt-4">
                  <span className="min-w-0 flex-1 text-xs leading-relaxed text-muted">
                    {service.rangeNote}
                  </span>
                  <a
                    href={enquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 min-h-[44px] items-center gap-1 text-sm font-semibold text-forest-700 transition-colors hover:text-forest-800"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
