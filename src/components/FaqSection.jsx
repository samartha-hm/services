import { ArrowUpRight, HelpCircle, MessageCircle, Plus } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

export default function FaqSection() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I have a question before starting: `
  );

  return (
    <section
      id="faq"
      className="border-b border-hairline bg-forest-50"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-4">
            <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-700">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Before you ask
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.5rem]">
              Good questions.
              <br />
              Straight answers.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              No hidden fine print, no awkward sales call. Here&apos;s how pricing, revisions and
              remote work actually happen.
            </p>

            <div className="mt-7 rounded-2xl border border-forest-100 bg-white/80 p-5">
              <p className="font-display text-lg font-bold tracking-tight text-ink">
                Still unsure if it fits?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Send the messy version of your idea — we&apos;ll tell you honestly what&apos;s
                possible within your budget.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask your question on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <ul className="border-t border-[#CFE0D3]">
              {FAQS.map((faq, index) => (
                <li key={faq.question} className="border-b border-[#CFE0D3]">
                  <details
                    name="faq"
                    open={index === 0}
                    className="faq-item group"
                  >
                    <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700">
                      <span className="flex min-w-0 items-start gap-3.5">
                        <span
                          className="mt-1 shrink-0 font-mono text-xs font-semibold tabular-nums text-forest-700"
                          aria-hidden="true"
                        >
                          0{index + 1}
                        </span>
                        <span className="font-display text-lg font-bold leading-snug tracking-[-0.01em] text-ink sm:text-xl">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        className="faq-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#BFD4C4] bg-white text-forest-700"
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </summary>
                    <div className="pb-5 pr-6 sm:pl-[2.35rem] sm:pr-16">
                      <p className="max-w-[64ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              Prices are starting points in INR and can be adjusted to your scope.{' '}
              <a
                href="#pricing"
                className="inline-flex min-h-[44px] items-center font-semibold text-forest-700 underline underline-offset-4 hover:text-forest-800"
              >
                See bundles &amp; pricing
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
