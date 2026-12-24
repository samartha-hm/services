import { ArrowUpRight, Check } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';
import BrowserMockup from './BrowserMockup';
import PhoneMockup from './PhoneMockup';
import Reveal from './Reveal';

export default function WorkSection({ onAddToQuote }) {
  const work = PORTFOLIO_ITEMS[0];
  const askSamplesHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! Could you share recent video editing, graphic design, or social media samples relevant to my business?`
  );

  return (
    <section id="work" className="bg-forest-900 text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-ochre-300">
              <span className="inline-flex h-2 w-2 rounded-full bg-ochre-300" aria-hidden="true" />
              Live project · {work.clientType}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.04] tracking-tight text-paper sm:text-4xl lg:text-[2.85rem]">
              A cafe website that takes orders straight to WhatsApp.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/70">
              Built for Pradya Cafe House — a real, live website you can open and use right now.
            </p>
          </div>

          <a
            href={work.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ochre-300 px-5 text-sm font-semibold text-forest-950 hover:bg-ochre-200 sm:w-auto"
          >
            <span>{work.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
          delay={90}
        >
          <div className="min-w-0 lg:col-span-9">
            <a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live website for ${work.title}`}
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
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-tight text-paper">
              {work.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-ochre-300">{work.clientType}</p>

            <p className="mt-4 text-base leading-relaxed text-paper/75">{work.summary}</p>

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

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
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
                      <p className="mt-0.5 text-sm leading-relaxed text-paper/65">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row">
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-white px-4 text-sm font-semibold text-forest-900 hover:bg-paper sm:w-auto sm:flex-1"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#quote"
                  onClick={() => onAddToQuote?.('web', 'web-order')}
                  className="btn-press inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/20 px-4 text-sm font-semibold text-paper hover:bg-white/10 sm:w-auto sm:flex-1"
                >
                  Build something like this
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-sm leading-relaxed text-paper/70">
          One live website so far — more work is in progress. Need to see recent video edits,
          thumbnails, or social media samples?{' '}
          <a
            href={askSamplesHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-semibold text-ochre-300 underline underline-offset-4 transition-colors hover:text-ochre-200"
          >
            Ask on WhatsApp
          </a>{' '}
          and we&apos;ll share relevant samples for your industry.
        </p>
      </div>
    </section>
  );
}
