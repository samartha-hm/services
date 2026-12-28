import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Asterisk,
  MessageCircle,
  X,
} from 'lucide-react';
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

export default function PriceFlexRail() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I saw your price note — here's my idea and the budget in my head: `
  );

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth < 1280) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="hidden xl:block">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="price-flex-panel"
        aria-label={
          open
            ? 'Close the flexible pricing note'
            : 'Flexible pricing: prices are a starting point, not a final verdict. Open the price note.'
        }
        onClick={() => setOpen((prev) => !prev)}
        className="btn-press price-rail group fixed inset-y-0 right-0 z-40 flex w-11 flex-col items-center justify-between border-l border-ochre-300/40 bg-forest-900 py-4 text-paper shadow-[-12px_0_28px_-24px_rgba(7,27,17,0.9)] hover:bg-forest-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ochre-200"
      >
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ochre-300/15 text-ochre-300 transition-transform duration-300 group-hover:rotate-45"
          aria-hidden="true"
        >
          <Asterisk className="h-4 w-4" />
        </span>

        <span
          className="flex min-h-0 flex-1 items-center justify-center overflow-hidden py-3"
          aria-hidden="true"
        >
          <span className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/90 [writing-mode:vertical-rl]">
            Prices are a starting point — not a final verdict
            <span className="hidden text-ochre-300 [@media(min-height:720px)]:inline">
              {' '}
              · let&apos;s talk
            </span>
          </span>
        </span>

        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ochre-300 text-forest-950 transition-colors ${
            open ? '' : 'group-hover:bg-ochre-200'
          }`}
          aria-hidden="true"
        >
          {open ? <X className="h-3.5 w-3.5" /> : <MessageCircle className="h-3.5 w-3.5" />}
        </span>
      </button>

      {open && (
        <div
          id="price-flex-panel"
          role="region"
          aria-label="Flexible pricing note"
          className="price-note-in fixed right-14 top-1/2 z-50 w-[356px] max-w-[calc(100vw-4.5rem)] -translate-y-1/2 overflow-hidden rounded-2xl border border-ochre-300/70 bg-paper text-ink shadow-frame"
        >
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-ochre-400/60 bg-ochre-50 px-5 py-3">
            <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-700">
              <Asterisk className="h-3.5 w-3.5" aria-hidden="true" />
              Price note · the honest version
            </p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label="Close pricing note"
              className="btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ochre-400/50 bg-white text-ink hover:bg-ochre-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 pb-5 pt-4">
            <p className="font-display text-[1.65rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink">
              Prices are a starting point.
              <br />
              Not a final verdict.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              Treat this like a menu, not a court order. Tell us your idea and the number in your
              head — we&apos;ll tell you honestly what fits, what to trim, and where we can meet
              you in the middle.
            </p>

            <ul className="mt-4 space-y-2 border-t border-dashed border-hairline pt-3.5">
              {PRICE_NOTES.map((note) => (
                <li key={note.question} className="flex gap-2.5 text-[13px] leading-snug">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ochre-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="font-semibold text-ink">{note.question}</span>{' '}
                    <span className="text-muted">{note.answer}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-xl border border-dashed border-ochre-400/70 bg-white/70 px-3.5 py-2.5">
              <p className="text-xs leading-relaxed text-ink/80">
                <span className="font-semibold text-forest-700">
                  No awkward haggling, promise.
                </span>{' '}
                Final scope, price &amp; timeline are always confirmed in writing before we start.
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-press mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Pitch us your budget</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="mt-1.5 flex items-center justify-between gap-3 px-0.5">
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[44px] items-center text-xs font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
              >
                Or build a quote first
              </a>
              <span
                aria-hidden="true"
                className="inline-block -rotate-3 rounded-md border-2 border-ochre-500/70 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-forest-700"
              >
                Flexible-ish
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
