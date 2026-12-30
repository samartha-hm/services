import { ArrowUpRight, Asterisk, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

const PRICE_NOTES = [
  {
    question: 'Tight budget?',
    answer: 'We trim the scope, not the quality.',
  },
  {
    question: 'Bigger dream?',
    answer: 'We scope it properly — no surprise invoices.',
  },
  {
    question: 'Off-menu idea?',
    answer: 'Those are usually the fun ones.',
  },
];

export default function PriceFlexTicket() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I saw the pricing note — I'd like to talk about a custom scope and budget.`
  );

  return (
    <aside
      aria-label="Flexible pricing note"
      className="relative mt-8 overflow-hidden rounded-2xl border border-dashed border-ochre-400/70 bg-ochre-50 px-5 py-5 sm:px-6 xl:hidden"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-ochre-100"
      />

      <div className="relative min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
            <Asterisk className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Price note · before you scroll
          </p>
          <span
            aria-hidden="true"
            className="inline-block -rotate-3 rounded-md border-2 border-ochre-500/60 bg-ochre-50/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-forest-700"
          >
            Flexible-ish
          </span>
        </div>

        <h3 className="mt-2.5 max-w-md font-display text-xl font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-2xl">
          Prices here are a starting point. Not a final verdict.
        </h3>

        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted">
          Think menu, not court order. Tell us your idea and the number in your head — we&apos;ll
          tell you honestly what fits, what to trim, and where we can meet you in the middle.
        </p>

        <ul className="mt-4 grid grid-cols-1 gap-2.5 border-t border-dashed border-ochre-400/50 pt-4 sm:grid-cols-3 sm:gap-4">
          {PRICE_NOTES.map((note) => (
            <li key={note.question} className="flex items-start gap-2 text-[13px] leading-snug">
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ochre-400"
                aria-hidden="true"
              />
              <span>
                <span className="block font-semibold text-ink">{note.question}</span>
                <span className="block text-muted">{note.answer}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-5 text-sm font-semibold text-white hover:bg-forest-800 sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Pitch us your budget</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#quote"
            className="inline-flex min-h-[44px] items-center justify-center text-xs font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
          >
            Or get a free quote first
          </a>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          <span className="font-semibold text-forest-700">No awkward haggling, promise.</span> Final
          scope, price &amp; timeline are always confirmed in writing before we start.
        </p>
      </div>
    </aside>
  );
}
