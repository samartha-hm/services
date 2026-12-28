import { useState } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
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
      className="relative mx-auto h-[290px] w-full max-w-[410px] select-none sm:h-[320px]"
    >
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ochre-100 sm:h-72 sm:w-72" />

      <div className="absolute left-[5%] top-[10%] flex h-[220px] w-[46%] -rotate-6 flex-col justify-between rounded-2xl border border-ochre-300/80 bg-paper p-4 shadow-card sm:h-[250px] sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <Heart className="h-4 w-4 shrink-0 text-forest-700" />
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
            Celebration invite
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
  const [openId, setOpenId] = useState(OCCASION_SERVICES[0].id);

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'm planning an event and would like to discuss digital invites, a video invitation or an event website.`
  );

  return (
    <section id="occasions" className="scroll-mt-20 border-b border-hairline bg-ochre-50">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.7rem]">
              Invites, videos &amp; event pages{' '}
              <span className="text-forest-700">for every occasion.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Weddings, birthdays, engagements, baby showers, housewarmings, graduations, store
              launches and conferences — we design the digital side of your event and deliver it
              remotely, anywhere in the world.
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
                href="#services"
                className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#C9C2B5] bg-white px-5 text-sm font-semibold text-ink hover:bg-stoneband sm:w-auto"
              >
                <span>See core services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 flex max-w-xl items-start gap-2 text-xs leading-relaxed text-muted">
              <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700" aria-hidden="true" />
              <span>
                Starting rates in INR. Based in India and delivering remotely worldwide — send your
                date, city/country, language and references on WhatsApp and we&apos;ll confirm the
                exact scope, timeline and price before starting.
              </span>
            </p>
          </div>

          <div className="hidden min-w-0 lg:col-span-5 lg:block">
            <OccasionPreview />
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-hairline bg-white shadow-card">
          {OCCASION_SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Sparkles;
            const isOpen = openId === service.id;
            const href = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumberRaw,
              service.enquiryMessage
            );
            const panelId = `occasion-panel-${service.id}`;
            const triggerId = `occasion-trigger-${service.id}`;

            return (
              <div key={service.id} className={index > 0 ? 'border-t border-hairline' : ''}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    className={`group flex min-h-[64px] w-full items-center gap-3 px-4 py-3 text-left transition-colors sm:gap-4 sm:px-6 sm:py-4 ${
                      isOpen ? 'bg-[#FCF9F2]' : 'bg-white hover:bg-[#FCF9F2]/70'
                    }`}
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen
                          ? 'bg-forest-700 text-paper'
                          : 'bg-forest-50 text-forest-700'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-display text-base font-bold leading-tight tracking-tight text-ink sm:text-lg">
                          {service.title}
                        </span>
                        {service.tag && (
                          <span className="hidden rounded-full bg-ochre-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-forest-900 sm:inline-flex">
                            {service.tag}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted sm:hidden">
                        <span className="font-mono font-semibold tabular-nums text-ink">
                          From {formatINR(service.startingPrice)}
                        </span>
                        {service.tag ? ` · ${service.tag}` : ''}
                      </span>
                    </span>

                    <span className="hidden shrink-0 text-right sm:block">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-muted">
                        From
                      </span>
                      <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                        {formatINR(service.startingPrice)}
                      </span>
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-forest-700' : 'text-muted'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="accordion-in border-t border-hairline bg-[#FCF9F2] px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:gap-6">
                      <div className="min-w-0 sm:col-span-7">
                        <p className="max-w-[60ch] text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-2.5">
                          {service.bullets.map((item) => (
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
                      </div>

                      <div className="flex min-w-0 flex-col justify-between gap-4 border-t border-ochre-300/60 pt-4 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                        <div>
                          <p className="text-xs font-medium text-muted">Starting at</p>
                          <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums tracking-tight text-ink">
                            {formatINR(service.startingPrice)}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-muted">
                            Custom quoted — share your event, date, language and references for a
                            confirmed scope and timeline.
                          </p>
                        </div>

                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Ask on WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 border-t border-ochre-300/60 pt-6">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink">
            More we can make on request
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {OCCASION_EXTRAS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-ochre-300/70 bg-white/70 px-3 py-1.5 text-xs font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
            Have a different occasion or idea? Tell us the event, deadline and the look you like —
            we deliver online, worldwide. If it can be designed, edited or built, we&apos;ll tell
            you honestly and quote it clearly.
          </p>
        </div>
      </div>
    </section>
  );
}
