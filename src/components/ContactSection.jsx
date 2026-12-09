import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

const PROCESS_STEPS = [
  'Message on WhatsApp or call with what you need.',
  'Receive clear scope, timeline & upfront pricing in ₹.',
  'Review a working preview before final handover.',
];

export default function ContactSection() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    "Hi! I'd like to discuss a project or service."
  );

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F1EFE9]">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Get in touch</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Have a project in mind or want advice on the right option for your business? Reach out
              directly by WhatsApp, phone, or email.
            </p>

            <div className="mt-7 border-t border-hairline pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-forest-700">
                How starting works
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm text-ink">
                {PROCESS_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-forest-700 pt-0.5">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="space-y-3.5 rounded-xl border border-hairline bg-white p-5 sm:p-7">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[68px] items-center justify-between gap-4 rounded-xl border-2 border-forest-700 bg-forest-50 px-4 py-3.5 transition-colors hover:bg-[#E2EFE6]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-700 text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-forest-700">
                      WhatsApp · Fastest Reply
                    </span>
                    <span className="block font-mono text-base font-bold text-ink">
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-forest-700">
                  <span className="hidden sm:inline">Chat now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={`tel:+${SITE_CONFIG.whatsappNumberRaw}`}
                className="flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-forest-700"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stoneband text-ink">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-muted">Call Direct</span>
                    <span className="block font-mono text-base font-semibold text-ink">
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-forest-700"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stoneband text-ink">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-muted">Email</span>
                    <span className="block break-words text-[13px] font-semibold leading-snug text-ink sm:text-base">
                      {SITE_CONFIG.email.replace('@', '@\u200B')}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-muted sm:block" aria-hidden="true" />
              </a>

              <p className="pt-2 text-xs text-muted">{SITE_CONFIG.availabilityNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
