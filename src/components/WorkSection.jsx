import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';
import BrowserMockup from './BrowserMockup';
import PhoneMockup from './PhoneMockup';
import SampleConcepts from './SampleConcepts';

export default function WorkSection({ onAddToQuote }) {
  const work = PORTFOLIO_ITEMS[0];
  const askSamplesHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! Could you share recent video editing, graphic design, or social media samples relevant to my business?`
  );

  return (
    <section id="work" className="surface-dark bg-forest-900 text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ochre-300">
              Live client work · open it yourself
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-4xl lg:text-[2.85rem]">
              A cafe website that takes orders straight to WhatsApp.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/70">
              Built for Pradya Cafe House — a real, live website you can open and use right now.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-4 lg:flex lg:justify-end">
            <a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ochre-300 px-5 text-sm font-semibold text-forest-950 hover:bg-ochre-200 sm:w-auto"
            >
              <span>{work.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-9">
            <a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre-300"
            >
              <BrowserMockup project={work} tone="dark" />
            </a>
          </div>

          <div className="hidden min-w-0 justify-center lg:col-span-3 lg:flex">
            <div className="w-[218px] max-w-full">
              <PhoneMockup project={work} />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-tight text-paper">
              {work.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-ochre-300">{work.clientType}</p>

            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-paper/75">
              {work.summary}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {work.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-paper/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ochre-300" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2">
              {work.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-paper/80"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 border-t border-white/10 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-paper">
              What a visitor can do
            </h3>

            <ol className="mt-5 space-y-4">
              {work.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ochre-300 font-mono text-xs font-bold text-forest-950">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-paper">{step.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-paper/65">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl bg-white px-4 text-sm font-semibold text-forest-900 hover:bg-paper"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#quote"
                onClick={() => onAddToQuote?.('web', 'web-order')}
                className="btn-press inline-flex min-h-[46px] w-full items-center justify-center rounded-xl border border-white/20 px-4 text-sm font-semibold text-paper hover:bg-white/10"
              >
                Get a website like this
              </a>
            </div>
          </div>
        </div>

        <SampleConcepts />

        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
            <span className="font-semibold text-paper">
              One live website so far — more client work is in progress.
            </span>{' '}
            Looking for video editing, design, or social media? We share relevant samples for
            your industry on WhatsApp.
          </p>
          <a
            href={askSamplesHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-ochre-300/50 bg-white/[0.06] px-5 text-sm font-semibold text-ochre-200 transition-colors hover:bg-white/[0.12] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask for samples</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
