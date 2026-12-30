import { ArrowUp, ArrowUpRight, Check, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

const PROCESS_STEPS = [
  {
    title: 'Message on WhatsApp or call',
    detail: 'Tell us what you do, what you need, and any deadline or reference you like.',
  },
  {
    title: 'Get clear scope & upfront pricing',
    detail: 'We confirm deliverables, timeline, revision rounds and payment milestones in writing.',
  },
  {
    title: 'Review a working preview',
    detail:
      'See the real build before final handover — 2 structured revision rounds included, and the balance is due only on preview approval for websites and brand kits.',
  },
];

export default function ContactSection() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project or service.`
  );

  return (
    <section id="contact" className="surface-dark bg-forest-900 text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
          <div className="min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-4xl lg:text-[2.65rem]">
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70 sm:text-lg">
              Send a WhatsApp message with your business and what you need. We&apos;ll reply during
              working hours with a clear scope, timeline and price — no obligation, no payment now.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/60">
              Independent studio — you talk directly with the person doing the work. No account
              managers, no hand-offs.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className="space-y-3.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-ochre-200 bg-ochre-300 px-4 py-4 text-forest-950 hover:bg-ochre-200 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-ochre-300">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-forest-950">
                      WhatsApp · Fastest reply
                    </span>
                    <span className="block font-mono text-lg font-bold tabular-nums text-forest-950">
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold">
                  <span className="hidden sm:inline">Chat now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={`tel:+${SITE_CONFIG.whatsappNumberRaw}`}
                className="btn-press flex min-h-[68px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-paper transition-colors hover:border-ochre-300/60 hover:bg-white/[0.07] sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre-300">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-paper/70">Call direct</span>
                    <span className="block font-mono text-base font-semibold tabular-nums text-paper">
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-paper/60" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="btn-press flex min-h-[68px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-paper transition-colors hover:border-ochre-300/60 hover:bg-white/[0.07] sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ochre-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-paper/70">Email</span>
                    <span className="block break-words text-[13px] font-semibold leading-snug text-paper sm:text-base">
                      {SITE_CONFIG.email.replace('@', '@\u200B')}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="hidden h-4 w-4 shrink-0 text-paper/60 sm:block"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-5 text-xs leading-relaxed text-paper/70">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ochre-300" aria-hidden="true" />
              <span>{SITE_CONFIG.availabilityNote}</span>
            </p>

            <p className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-paper/75">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ochre-300" aria-hidden="true" />
              <span>
                <span className="font-semibold text-paper">No payment to get a quote.</span> Fixed
                scope &amp; price in writing · 2 structured revision rounds included.
              </span>
            </p>

            <p className="mt-3 text-xs leading-relaxed text-paper/65">
              Serving businesses, creators and families in India and worldwide — everything
              remote. Websites, social media, graphic design, video editing and event invites
              under one roof.
            </p>
          </div>

          <div className="min-w-0 border-t border-white/10 pt-8 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:border-t-0 lg:pt-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-paper">
              How starting works
            </h3>
            <ol className="mt-5 space-y-5">
              {PROCESS_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ochre-300 font-mono text-xs font-bold text-forest-950">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-paper">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-paper/65">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href="#quote"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ochre-300 underline underline-offset-4 transition-colors hover:text-ochre-200"
            >
              <span>Want a number first? Get a free estimate</span>
              <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
