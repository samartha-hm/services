import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';
import BrowserMockup from './BrowserMockup';
import PhoneMockup from './PhoneMockup';

export default function HeroSection() {
  const featuredWork = PORTFOLIO_ITEMS[0];
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project.`
  );

  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="min-w-0 lg:col-span-6">
          <p
            className="hero-fade inline-flex items-center gap-2 text-sm font-medium text-forest-700"
            style={{ animationDelay: '40ms' }}
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-forest-700" aria-hidden="true" />
            Websites, social media, design &amp; video under one roof
          </p>

          <h1 className="mt-5 font-display text-[2.65rem] font-bold leading-[0.99] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4rem] xl:text-[4.35rem]">
            <span className="block overflow-hidden pb-0.5">
              <span className="hero-rise block" style={{ animationDelay: '80ms' }}>
                Everything digital
              </span>
            </span>
            <span className="block overflow-hidden pb-0.5">
              <span className="hero-rise block" style={{ animationDelay: '170ms' }}>
                your business needs
              </span>
            </span>
            <span className="block overflow-hidden pb-0.5">
              <span className="hero-rise block" style={{ animationDelay: '260ms' }}>
                to grow.
              </span>
            </span>
          </h1>

          <p
            className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: '360ms' }}
          >
            {SITE_CONFIG.studioName} builds the website, runs the social media, designs the
            graphics, and edits the videos that turn attention into real enquiries — without
            juggling four freelancers.
          </p>

          <div
            className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '450ms' }}
          >
            <a
              href="#quote"
              className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-6 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto"
            >
              <span>Build your quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-[#C9C2B5] bg-white px-6 text-sm font-semibold text-ink hover:bg-stoneband sm:w-auto"
            >
              <span>See live work</span>
            </a>
          </div>

          <p
            className="hero-fade mt-3 text-sm text-muted"
            style={{ animationDelay: '510ms' }}
          >
            Prefer to talk first?{' '}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800 sm:min-h-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
            </a>
          </p>

          <dl
            className="hero-fade mt-9 grid grid-cols-1 gap-4 border-t border-hairline pt-6 min-[420px]:grid-cols-3"
            style={{ animationDelay: '590ms' }}
          >
            <div>
              <dt className="text-xs font-medium text-muted">Websites from</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-ink">
                {formatINR(7999)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Reels from</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-ink">
                {formatINR(899)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Working hours</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">Mon–Sat · 10 AM–8 PM IST</dd>
            </div>
          </dl>
        </div>

        <div className="hero-frame min-w-0 lg:col-span-6">
          <div className="relative mx-auto max-w-[600px] lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.25rem] bg-forest-50/80"
              aria-hidden="true"
            />

            <a
              href={featuredWork.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live website for ${featuredWork.title}`}
              className="group block rounded-[22px] shadow-frame transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700"
            >
              <div className="rounded-[22px] bg-white p-2">
                <BrowserMockup project={featuredWork} priority />
              </div>
            </a>

            <div className="hero-phone absolute -bottom-8 -left-4 hidden w-[124px] sm:block lg:w-[142px]">
              <PhoneMockup project={featuredWork} />
            </div>

            <div
              className="hero-fade absolute -bottom-5 right-3 hidden items-center gap-2 rounded-full border border-hairline bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-card md:inline-flex"
              style={{ animationDelay: '760ms' }}
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-forest-600" aria-hidden="true" />
              <span>Pradya Cafe House — live in Bengaluru</span>
            </div>

            <a
              href={featuredWork.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4 hover:text-forest-800 md:hidden"
            >
              <span>Live website: {featuredWork.title}, Bengaluru</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
