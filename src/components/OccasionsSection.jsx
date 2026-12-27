import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clapperboard,
  Film,
  Globe,
  Heart,
  MessageCircle,
  PartyPopper,
  Play,
  Sparkles,
  WandSparkles,
} from 'lucide-react';
import { OCCASION_EXTRAS, OCCASION_SERVICES } from '../data/occasions';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';
import Reveal from './Reveal';

const ICONS = {
  heart: Heart,
  play: Play,
  wand: WandSparkles,
  clapperboard: Clapperboard,
  globe: Globe,
  film: Film,
  party: PartyPopper,
  calendar: CalendarDays,
};

function OccasionPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[290px] w-full max-w-[350px] select-none sm:h-[320px] sm:max-w-[410px]"
    >
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ochre-100 sm:h-72 sm:w-72" />

      <div className="absolute left-[5%] top-[10%] flex h-[220px] w-[46%] -rotate-6 flex-col justify-between rounded-2xl border border-ochre-300/80 bg-paper p-4 shadow-card sm:h-[250px] sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <Heart className="h-4 w-4 shrink-0 text-forest-700" />
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
            Wedding invite
          </span>
        </div>

        <div>
          <p className="font-display text-2xl font-bold leading-[1.02] tracking-tight text-ink sm:text-[1.9rem]">
            Save
            <br />
            the Date
          </p>
          <span className="mt-3 block h-px w-10 bg-ochre-400" />
          <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted sm:text-[9px]">
            Card · Map · RSVP
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-forest-700" />
          <span className="h-1.5 w-14 rounded-full bg-stoneband" />
        </div>
      </div>

      <div className="absolute right-[5%] top-[4%] flex h-[238px] w-[46%] rotate-3 flex-col rounded-[1.75rem] border border-forest-700/40 bg-forest-900 p-2.5 shadow-frame sm:h-[270px] sm:p-3">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-forest-700 via-forest-800 to-forest-950 p-3">
          <span className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-ochre-300/25" />
          <span className="absolute -bottom-7 -left-6 h-24 w-24 rounded-full bg-ochre-300/15" />

          <div className="relative flex items-center justify-between text-paper/70">
            <span className="font-mono text-[8px] uppercase tracking-[0.14em]">Video invite</span>
            <span className="h-1.5 w-1.5 rounded-full bg-ochre-300" />
          </div>

          <span className="relative mt-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink shadow-card">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>

          <div className="relative mt-auto">
            <p className="font-display text-lg font-bold leading-tight text-paper sm:text-xl">
              You&apos;re
              <br />
              invited
            </p>
            <div className="mt-3 flex items-end gap-1">
              {[8, 14, 10, 18, 12, 20, 9, 15, 11, 17].map((height, index) => (
                <span
                  key={index}
                  className="w-1 rounded-full bg-ochre-300/75"
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-hairline bg-white px-3.5 py-2 text-[11px] font-semibold text-ink shadow-card sm:text-xs">
        <MessageCircle className="h-3.5 w-3.5 text-forest-700" aria-hidden="true" />
        <span>Card + video + website</span>
      </div>
    </div>
  );
}

export default function OccasionsSection() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'm planning a wedding / event and would like to discuss digital invites, a video invitation or an event website.`
  );

  return (
    <section id="occasions" className="scroll-mt-20 border-b border-hairline bg-ochre-50">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-forest-700">
              <span className="inline-flex h-2 w-2 rounded-full bg-forest-700" aria-hidden="true" />
              Occasions &amp; events · Custom quoted
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.04] tracking-tight text-ink sm:text-4xl lg:text-[2.85rem]">
              Wedding cards, video invites{' '}
              <span className="text-forest-700">&amp; event pages.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Beyond business websites and monthly content, we design the digital side of your
              celebrations — from animated wedding invitations and caricature cards to a full
              wedding website with schedule, maps and RSVP. Birthdays, engagements, launches and
              corporate events are welcome too.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-5 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Plan my event on WhatsApp</span>
              </a>
              <a
                href="#quote"
                className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#C9C2B5] bg-white px-5 text-sm font-semibold text-ink hover:bg-stoneband sm:w-auto"
              >
                <span>Build a business quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted">
              Starting rates below are in INR. Send your date, language and references on WhatsApp
              and we&apos;ll confirm the exact scope, timeline and price before starting.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <OccasionPreview />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OCCASION_SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Sparkles;
            const href = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumberRaw,
              service.enquiryMessage
            );

            return (
              <Reveal
                key={service.id}
                className="h-full min-w-0"
                delay={(index % 4) * 65}
              >
                <article className="flex h-full min-w-0 flex-col rounded-2xl border border-hairline bg-white p-5 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {service.tag && (
                      <span className="shrink-0 rounded-full bg-ochre-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-forest-900">
                        {service.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-hairline pt-4">
                    {service.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-snug text-ink"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-hairline pt-4">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                        Starting at
                      </span>
                      <span className="mt-0.5 block font-mono text-lg font-bold leading-none tabular-nums text-ink">
                        {formatINR(service.startingPrice)}
                        {service.priceSuffix}
                      </span>
                    </div>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
                    >
                      <span>Ask on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-hairline bg-white/70 p-5 sm:p-6">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink">
            More we can make on request
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {OCCASION_EXTRAS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-ochre-300/70 bg-paper px-3 py-1.5 text-xs font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Have a different idea? Tell us the occasion, the deadline and the look you like — if it
            can be designed, edited or built, we&apos;ll tell you honestly and quote it clearly.
          </p>
        </div>
      </div>
    </section>
  );
}
