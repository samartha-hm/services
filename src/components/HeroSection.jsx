import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';
import PhoneMockup from './PhoneMockup';

export default function HeroSection() {
  const featuredWork = PORTFOLIO_ITEMS[0];
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project.`
  );

  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 px-5 pb-16 pt-9 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-x-10 lg:pb-24 lg:pt-20">
        <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <p
            className="hero-fade font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-700"
            style={{ animationDelay: '20ms' }}
          >
            Websites · Social Media · Graphic Design · Video Editing
          </p>
          <h1 className="mt-3 font-display text-[2.1rem] font-bold leading-[1.02] tracking-[-0.035em] text-ink min-[390px]:text-[2.3rem] sm:text-5xl lg:text-[3.3rem] xl:text-[3.85rem]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-rise block" style={{ animationDelay: '60ms' }}>
                Turn attention
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-rise block" style={{ animationDelay: '140ms' }}>
                into orders.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-rise block text-forest-700" style={{ animationDelay: '220ms' }}>
                Under one roof.
              </span>
            </span>
          </h1>

          <p
            className="hero-fade mt-5 max-w-[54ch] text-base leading-relaxed text-muted sm:mt-6 sm:text-lg"
            style={{ animationDelay: '320ms' }}
          >
            {SITE_CONFIG.studioName} builds the website, runs your social media, designs the
            graphics, and edits the videos — one accountable studio for every digital chapter,
            without juggling four freelancers.
          </p>
        </div>

        <div
          className="hero-fade mt-7 min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2"
          style={{ animationDelay: '410ms' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#quote"
              className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-6 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto sm:flex-1 lg:flex-none"
            >
              <span>Get a free quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-[#C9C2B5] bg-white px-6 text-sm font-semibold text-ink hover:bg-stoneband sm:w-auto sm:flex-1 lg:flex-none"
            >
              <span>See live work</span>
            </a>
          </div>

          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span>Free estimate · no sign-up · no payment now.</span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800 sm:min-h-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Or WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
            </a>
          </p>
        </div>

        <div className="hero-frame relative mt-10 min-w-0 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center">
          <div className="relative mx-auto w-full max-w-[350px] sm:max-w-[400px]">
            <div
              className="absolute inset-x-2 bottom-16 top-6 -rotate-2 rounded-[2.4rem] bg-ochre-100 sm:inset-x-8"
              aria-hidden="true"
            />

            <div className="relative mb-2 flex justify-center">
              <p
                className="hero-fade inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-semibold text-ink shadow-card"
                style={{ animationDelay: '720ms' }}
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-forest-600" aria-hidden="true" />
                <span>Live · {featuredWork.title}</span>
              </p>
            </div>

            <div className="relative flex justify-center px-6 pb-4 pt-1 sm:px-8">
              <a
                href={featuredWork.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the live website for ${featuredWork.title}`}
                className="group relative block w-[214px] rounded-[26px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700 sm:w-[238px]"
              >
                <PhoneMockup
                  project={featuredWork}
                  priority
                  className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                />
              </a>
            </div>

            <a
              href={featuredWork.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-1 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
            >
              <span>Open live site: {featuredWork.title}, Bengaluru</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="hero-fade mt-8 min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-3 lg:mt-9 lg:self-end"
          style={{ animationDelay: '500ms' }}
        >
          <dl className="grid grid-cols-3 gap-x-4 border-t border-hairline pt-5">
            <div>
              <dt className="text-xs font-medium leading-snug text-muted">
                Websites from
              </dt>
              <dd className="mt-1 font-mono text-[15px] font-semibold tabular-nums text-ink sm:text-base">
                {formatINR(7999)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium leading-snug text-muted">
                Reels from
              </dt>
              <dd className="mt-1 font-mono text-[15px] font-semibold tabular-nums text-ink sm:text-base">
                {formatINR(899)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium leading-snug text-muted">
                Invites from
              </dt>
              <dd className="mt-1 font-mono text-[15px] font-semibold tabular-nums text-ink sm:text-base">
                {formatINR(799)}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Mon–Sat · 10 AM–8 PM IST · India &amp; worldwide, remote
            <br />
            Scope and fixed price confirmed in writing before work starts — no hidden costs.
          </p>
        </div>
      </div>
    </section>
  );
}
