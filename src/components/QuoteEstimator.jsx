import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, RotateCcw } from 'lucide-react';
import { QUOTE_ADDONS, QUOTE_GROUPS } from '../data/quoteOptions';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/links';

const PACK_SAVINGS = {
  'design-poster-pack': 496,
  'design-carousel-pack': 696,
  'video-reels-pack': 1491,
  'video-yt-pack': 997,
};

const DEFAULT_SELECTIONS = {
  web: 'web-none',
  social: 'social-none',
  design: 'design-none',
  video: 'video-none',
};

const DEFAULT_ADDONS = {
  care: false,
};

function formatOptionPrice(price, period) {
  if (period === 'none' || !price) return '—';
  return `${formatINR(price)}${period === 'monthly' ? '/mo' : ''}`;
}

export default function QuoteEstimator({ preset }) {
  const [selections, setSelections] = useState(DEFAULT_SELECTIONS);
  const [addons, setAddons] = useState(DEFAULT_ADDONS);

  useEffect(() => {
    if (!preset?.category || !preset?.optionId) return;
    setSelections((prev) => ({ ...prev, [preset.category]: preset.optionId }));
  }, [preset]);

  const handleSelect = (groupId, optionId) => {
    setSelections((prev) => ({ ...prev, [groupId]: optionId }));
    if (groupId === 'web' && optionId === 'web-none') {
      setAddons((prev) => ({ ...prev, care: false }));
    }
  };

  const handleReset = () => {
    setSelections(DEFAULT_SELECTIONS);
    setAddons(DEFAULT_ADDONS);
  };

  const websiteSelected = Boolean(selections.web && selections.web !== 'web-none');
  const careSelected = addons.care && websiteSelected;

  const chosenItems = useMemo(
    () =>
      QUOTE_GROUPS.map((group) => {
        const option =
          group.options.find((item) => item.id === selections[group.id]) ?? group.options[0];
        return { group, option };
      }).filter(({ option }) => option.period !== 'none'),
    [selections]
  );

  const chosenAddons = useMemo(
    () => (careSelected ? QUOTE_ADDONS : []),
    [careSelected]
  );

  const totals = useMemo(() => {
    let oneTime = 0;
    let monthly = 0;
    let savings = 0;

    chosenItems.forEach(({ option }) => {
      if (option.period === 'monthly') monthly += option.price;
      else oneTime += option.price;
      savings += PACK_SAVINGS[option.id] || 0;
    });

    chosenAddons.forEach((addon) => {
      if (addon.period === 'monthly') monthly += addon.price;
      else oneTime += addon.price;
    });

    return { oneTime, monthly, savings };
  }, [chosenItems, chosenAddons]);

  const hasItems = chosenItems.length > 0 || chosenAddons.length > 0;
  const hasOneTime = totals.oneTime > 0;
  const hasMonthly = totals.monthly > 0;
  const headlineAmount = totals.oneTime + totals.monthly;
  const headlineLabel =
    hasOneTime && hasMonthly
      ? 'First-month estimate'
      : hasMonthly
        ? 'Monthly estimate'
        : 'One-time estimate';
  const headlineSuffix = hasMonthly && !hasOneTime ? '/mo' : '';

  const whatsappHref = useMemo(() => {
    if (!hasItems) {
      return buildWhatsAppUrl(
        SITE_CONFIG.whatsappNumberRaw,
        `Hi ${SITE_CONFIG.studioName}! I'd like help choosing the right services for my business.`
      );
    }

    const lines = [
      `Hi ${SITE_CONFIG.studioName}! Here's my estimate from your website:`,
      '',
      ...chosenItems.map(
        ({ option }) => `• ${option.name} — ${formatOptionPrice(option.price, option.period)}`
      ),
      ...chosenAddons.map(
        (addon) => `• Add-on: ${addon.name} — ${formatOptionPrice(addon.price, addon.period)}`
      ),
      '',
    ];

    if (hasOneTime) lines.push(`One-time: ${formatINR(totals.oneTime)}`);
    if (hasMonthly) lines.push(`Monthly: ${formatINR(totals.monthly)}/mo`);
    if (hasOneTime && hasMonthly) {
      lines.push(`Estimated first-month total: ${formatINR(headlineAmount)}`);
    } else if (hasOneTime) {
      lines.push(`Estimated total: ${formatINR(totals.oneTime)}`);
    } else {
      lines.push(`Estimated monthly total: ${formatINR(totals.monthly)}/mo`);
    }
    if (totals.savings > 0) {
      lines.push(`Pack savings included: ${formatINR(totals.savings)}`);
    }

    lines.push('', 'Please confirm the scope, timeline and next steps.');

    return buildWhatsAppUrl(SITE_CONFIG.whatsappNumberRaw, lines.join('\n'));
  }, [chosenAddons, chosenItems, hasItems, hasMonthly, hasOneTime, headlineAmount, totals]);

  return (
    <section
      id="quote"
      className="scroll-mt-20 border-b border-hairline bg-[#EFEBE2]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-forest-700">
              <span className="inline-flex h-2 w-2 rounded-full bg-forest-700" aria-hidden="true" />
              Quick estimate · No sign-up
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink sm:text-4xl">
              Build your quote in a few taps.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Pick one option per service — skip anything you don&apos;t need yet. The total
              updates live, and one tap sends your selection to WhatsApp for confirmation.
            </p>
          </div>

          <a
            href="#pricing"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800 sm:self-auto"
          >
            <span>Compare ready-made packages</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8">
            {QUOTE_GROUPS.map((group) => {
              const headingId = `quote-heading-${group.id}`;

              return (
                <fieldset
                  key={group.id}
                  aria-labelledby={headingId}
                  className="min-w-0 rounded-2xl border border-hairline bg-white p-4 sm:p-5"
                >
                  <div className="mb-4">
                    <h3
                      id={headingId}
                      className="font-display text-xl font-bold tracking-tight text-ink"
                    >
                      {group.legend}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{group.hint}</p>
                  </div>

                  <div className="space-y-2.5">
                    {group.options.map((option) => {
                      const inputId = `quote-${option.id}`;
                      const isChecked = selections[group.id] === option.id;

                      return (
                        <label
                          key={option.id}
                          htmlFor={inputId}
                          className="quote-option flex min-h-[56px] cursor-pointer items-start gap-3 rounded-xl border border-hairline bg-white p-3"
                        >
                          <input
                            id={inputId}
                            type="radio"
                            name={`quote-${group.id}`}
                            value={option.id}
                            checked={isChecked}
                            onChange={() => handleSelect(group.id, option.id)}
                            className="sr-only"
                          />
                          <span
                            className="option-indicator mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="flex items-start justify-between gap-3">
                              <span className="text-sm font-semibold leading-snug text-ink">
                                {option.name}
                              </span>
                              <span className="shrink-0 font-mono text-[13px] font-semibold leading-snug tabular-nums text-ink">
                                {formatOptionPrice(option.price, option.period)}
                              </span>
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-muted">
                              {option.detail}
                            </span>
                            {option.badge && (
                              <span className="mt-2 inline-flex rounded-full bg-ochre-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A4A12]">
                                {option.badge}
                              </span>
                            )}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          <div id="quote-summary" className="min-w-0 lg:col-span-4">
            <div className="rounded-2xl bg-forest-900 p-5 text-paper shadow-frame sm:p-6 lg:sticky lg:top-24">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ochre-300">
                    Your estimate
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-paper">
                    {hasItems ? 'Ready to send' : 'Pick a service'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!hasItems && !careSelected}
                  className="btn-press inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-semibold text-paper/80 transition-colors hover:bg-white/10 hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {hasItems ? (
                <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                  {chosenItems.map(({ group, option }) => (
                    <li
                      key={option.id}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug text-paper">
                          {option.name}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-paper/65">
                          {group.legend}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[13px] font-semibold tabular-nums text-paper">
                        {formatOptionPrice(option.price, option.period)}
                      </span>
                    </li>
                  ))}
                  {chosenAddons.map((addon) => (
                    <li
                      key={addon.id}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug text-paper">
                          {addon.name}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-paper/65">Add-on</span>
                      </span>
                      <span className="shrink-0 font-mono text-[13px] font-semibold tabular-nums text-paper">
                        {formatOptionPrice(addon.price, addon.period)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-white/20 px-4 py-5 text-sm leading-relaxed text-paper/65">
                  Choose at least one option on the left to see your live estimate. Or message us
                  directly and we&apos;ll help you pick.
                </p>
              )}

              <label
                htmlFor="quote-addon-care"
                className={`mt-5 flex min-h-[56px] items-start gap-3 rounded-xl border border-white/15 p-3 transition-colors ${
                  websiteSelected
                    ? 'cursor-pointer hover:bg-white/[0.06]'
                    : 'cursor-not-allowed opacity-50'
                }`}
              >
                <input
                  id="quote-addon-care"
                  type="checkbox"
                  checked={careSelected}
                  disabled={!websiteSelected}
                  onChange={(event) =>
                    setAddons((prev) => ({ ...prev, care: event.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 accent-ochre-300"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-sm font-semibold leading-snug text-paper">
                      Add Website Care &amp; Domain Retainer
                    </span>
                    <span className="shrink-0 font-mono text-[13px] font-semibold tabular-nums text-ochre-200">
                      {formatINR(1499)}/mo
                    </span>
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-paper/70">
                    {websiteSelected
                      ? 'Text/price edits, custom domain DNS & monthly checks.'
                      : 'Pick a website option above to add monthly care.'}
                  </span>
                </span>
              </label>

              <div className="mt-5 border-t border-white/10 pt-5">
                {hasOneTime && hasMonthly && (
                  <dl className="mb-3 space-y-1.5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-paper/60">One-time</dt>
                      <dd className="font-mono tabular-nums text-paper">
                        {formatINR(totals.oneTime)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-paper/60">Every month</dt>
                      <dd className="font-mono tabular-nums text-paper">
                        {formatINR(totals.monthly)}/mo
                      </dd>
                    </div>
                  </dl>
                )}

                <p className="mt-3 text-xs font-medium text-paper/70">{headlineLabel}</p>
                <p
                  key={headlineAmount}
                  className="total-pop mt-1 font-mono text-4xl font-bold tabular-nums tracking-tight text-paper"
                >
                  {formatINR(headlineAmount)}
                  {headlineSuffix && (
                    <span className="ml-1 text-base font-semibold text-paper/60">/mo</span>
                  )}
                </p>

                {totals.savings > 0 && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ochre-300/15 px-3 py-1 text-xs font-semibold text-ochre-200">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pack savings included: {formatINR(totals.savings)}</span>
                  </p>
                )}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ochre-300 px-5 text-sm font-semibold text-forest-950 hover:bg-ochre-200"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{hasItems ? 'Send estimate on WhatsApp' : 'Ask us on WhatsApp'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-3 text-[11px] leading-relaxed text-paper/70">
                Estimates use starting rates in INR. We confirm final scope, timeline and payment
                terms on WhatsApp before work starts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
