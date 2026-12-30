import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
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

const SHORT_GROUP_LABELS = {
  web: 'Website',
  social: 'Social',
  design: 'Design',
  video: 'Video',
};

function formatOptionPrice(price, period) {
  if (period === 'none' || !price) return '—';
  return `${formatINR(price)}${period === 'monthly' ? '/mo' : ''}`;
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function QuoteEstimator({ preset }) {
  const [selections, setSelections] = useState(DEFAULT_SELECTIONS);
  const [addons, setAddons] = useState(DEFAULT_ADDONS);
  const [activeGroup, setActiveGroup] = useState(QUOTE_GROUPS[0].id);
  const [addedNote, setAddedNote] = useState('');
  const noteTimer = useRef(null);
  const groupsTopRef = useRef(null);
  const summaryRef = useRef(null);
  const tabRefs = useRef({});

  const eventHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'm planning an event and would like a custom quote for invites, a video or an event page.`
  );

  useEffect(() => {
    if (!preset?.category || !preset?.optionId) return;

    setSelections((prev) => ({ ...prev, [preset.category]: preset.optionId }));
    setActiveGroup(preset.category);

    const group = QUOTE_GROUPS.find((item) => item.id === preset.category);
    const option = group?.options.find((item) => item.id === preset.optionId);
    if (option) {
      setAddedNote(`Added to your estimate: ${option.name}`);
    }

    if (noteTimer.current) window.clearTimeout(noteTimer.current);
    noteTimer.current = window.setTimeout(() => setAddedNote(''), 7000);
  }, [preset]);

  useEffect(
    () => () => {
      if (noteTimer.current) window.clearTimeout(noteTimer.current);
    },
    []
  );

  const handleSelect = (groupId, optionId) => {
    setSelections((prev) => ({ ...prev, [groupId]: optionId }));
    if (groupId === 'web' && optionId === 'web-none') {
      setAddons((prev) => ({ ...prev, care: false }));
    }
  };

  const handleReset = () => {
    setSelections(DEFAULT_SELECTIONS);
    setAddons(DEFAULT_ADDONS);
    setAddedNote('');
    if (noteTimer.current) window.clearTimeout(noteTimer.current);
  };

  const isGroupChosen = (group) => {
    const option = group.options.find((item) => item.id === selections[group.id]);
    return Boolean(option && option.period !== 'none');
  };

  const scrollToGroups = () => {
    groupsTopRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const scrollToSummary = () => {
    summaryRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleMobileStep = (targetId) => {
    if (targetId) {
      setActiveGroup(targetId);
      window.requestAnimationFrame(() => {
        scrollToGroups();
        tabRefs.current[targetId]?.focus({ preventScroll: true });
      });
    } else {
      scrollToSummary();
    }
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
  const headlineLabel = !hasItems
    ? 'Running total'
    : hasOneTime && hasMonthly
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

  const activeIndex = QUOTE_GROUPS.findIndex((group) => group.id === activeGroup);
  const nextGroup = QUOTE_GROUPS[activeIndex + 1] ?? null;
  const liveTotalText = hasItems
    ? `Estimate updated: ${headlineLabel} ${formatINR(headlineAmount)}${
        headlineSuffix ? ' per month' : ''
      }.`
    : 'No services selected yet.';

  return (
    <section id="quote" className="border-b border-hairline bg-[#EFEBE2]">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.6rem]">
              Get a free quote in a few taps.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Pick one option per service — skip anything you don&apos;t need yet. The total
              updates live, and one tap sends your selection to WhatsApp so we can confirm the
              scope and exact price. Free, no sign-up, no payment now.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-0.5 sm:items-end">
            <a
              href="#pricing"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
            >
              <span>Compare ready-made packages</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={eventHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4 transition-colors hover:text-forest-800"
            >
              <span>Planning an event? Get an occasion quote</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div ref={groupsTopRef} className="min-w-0 scroll-mt-24 lg:col-span-8">
            <div className="md:hidden">
              <div className="mb-2 flex items-center justify-between px-0.5 text-xs text-muted">
                <span>Choose a category</span>
                <span aria-hidden="true">
                  {activeIndex + 1} of {QUOTE_GROUPS.length}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-hairline bg-white p-1.5">
                {QUOTE_GROUPS.map((group) => {
                  const isActive = activeGroup === group.id;
                  const chosen = isGroupChosen(group);

                  return (
                    <button
                      key={group.id}
                      ref={(node) => {
                        tabRefs.current[group.id] = node;
                      }}
                      type="button"
                      onClick={() => setActiveGroup(group.id)}
                      aria-pressed={isActive}
                      aria-controls={`quote-group-${group.id}`}
                      className={`btn-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-forest-700 text-white'
                          : 'text-muted hover:bg-paper hover:text-ink'
                      }`}
                    >
                      <span>{SHORT_GROUP_LABELS[group.id] ?? group.legend}</span>
                      {chosen && (
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isActive ? 'bg-ochre-300' : 'bg-forest-600'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="sr-only">
                        {chosen ? ', option selected' : ', no option selected'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 md:mt-0 md:grid-cols-2">
              {QUOTE_GROUPS.map((group) => {
                const headingId = `quote-heading-${group.id}`;
                const displayOptions = [
                  ...group.options.filter((option) => option.period !== 'none'),
                  ...group.options.filter((option) => option.period === 'none'),
                ];
                const isActive = activeGroup === group.id;

                return (
                  <fieldset
                    key={group.id}
                    id={`quote-group-${group.id}`}
                    aria-labelledby={headingId}
                    className={`min-w-0 rounded-2xl border border-hairline bg-white p-4 sm:p-5 ${
                      isActive ? 'block' : 'hidden'
                    } md:block`}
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
                      {displayOptions.map((option) => {
                        const inputId = `quote-${option.id}`;
                        const isChecked = selections[group.id] === option.id;
                        const isSkip = option.period === 'none';

                        return (
                          <label
                            key={option.id}
                            htmlFor={inputId}
                            className={`quote-option flex min-h-[56px] cursor-pointer items-start gap-3 rounded-xl border border-hairline p-3 ${
                              isSkip ? 'is-skip bg-paper/60' : 'bg-white'
                            }`}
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
                                <span
                                  className={`text-sm font-semibold leading-snug ${
                                    isSkip ? 'text-muted' : 'text-ink'
                                  }`}
                                >
                                  {option.name}
                                </span>
                                <span
                                  className={`shrink-0 font-mono text-[13px] font-semibold leading-snug tabular-nums ${
                                    isSkip ? 'font-medium text-muted' : 'text-ink'
                                  }`}
                                >
                                  {isSkip
                                    ? 'Skip'
                                    : formatOptionPrice(option.price, option.period)}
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

                    <button
                      type="button"
                      onClick={() =>
                        handleMobileStep(nextGroup ? nextGroup.id : null)
                      }
                      className="btn-press mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#C9C2B5] bg-paper px-4 text-sm font-semibold text-ink hover:bg-stoneband md:hidden"
                    >
                      <span>
                        {nextGroup ? `Next: ${nextGroup.legend}` : 'Review estimate'}
                      </span>
                      {nextGroup ? (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </fieldset>
                );
              })}
            </div>
          </div>

          <div
            id="quote-summary"
            ref={summaryRef}
            className="min-w-0 scroll-mt-24 lg:col-span-4"
          >
            <div className="surface-dark rounded-2xl bg-forest-900 p-5 text-paper shadow-frame sm:p-6 lg:sticky lg:top-20">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-paper">
                    Your estimate
                  </h3>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      hasItems ? 'text-ochre-300' : 'text-paper/65'
                    }`}
                  >
                    {hasItems ? 'Ready to send — free, no obligation.' : 'Pick a service to get started.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!hasItems}
                  className="btn-press inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-semibold text-paper/80 transition-colors hover:bg-white/10 hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {addedNote && (
                <p
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-ochre-300/25 bg-ochre-300/10 px-3 py-2 text-xs font-medium leading-relaxed text-ochre-100"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ochre-300" aria-hidden="true" />
                  <span>{addedNote}</span>
                </p>
              )}

              {hasItems ? (
                <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                  {chosenItems.map(({ option }) => (
                    <li
                      key={option.id}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="min-w-0 font-medium leading-snug text-paper">
                        {option.name}
                      </span>
                      <span className="shrink-0 font-mono text-[13px] font-semibold leading-snug tabular-nums text-paper">
                        {formatOptionPrice(option.price, option.period)}
                      </span>
                    </li>
                  ))}
                  {chosenAddons.map((addon) => (
                    <li
                      key={addon.id}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="min-w-0 font-medium leading-snug text-paper">
                        {addon.name}
                      </span>
                      <span className="shrink-0 font-mono text-[13px] font-semibold leading-snug tabular-nums text-paper">
                        {formatOptionPrice(addon.price, addon.period)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-paper/70">
                  Choose at least one option to see your live estimate — or message us directly and
                  we&apos;ll help you pick.
                </p>
              )}

              <label
                htmlFor="quote-addon-care"
                className={`mt-5 flex min-h-[56px] items-start gap-3 rounded-xl border p-3 transition-colors ${
                  websiteSelected
                    ? 'cursor-pointer border-white/15 hover:bg-white/[0.06]'
                    : 'cursor-not-allowed border-white/10 bg-white/[0.02]'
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
                  className="mt-0.5 h-4 w-4 shrink-0 accent-ochre-300 disabled:opacity-50"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span
                      className={`text-sm font-semibold leading-snug ${
                        websiteSelected ? 'text-paper' : 'text-paper/70'
                      }`}
                    >
                      Add Website Care &amp; Domain Retainer
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[13px] font-semibold tabular-nums ${
                        websiteSelected ? 'text-ochre-200' : 'text-paper/50'
                      }`}
                    >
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

              <p className="mt-3 text-xs leading-relaxed text-paper/70">
                No payment now. These are starting rates in INR — a starting point, not a final
                verdict. We can tune the scope to your budget and confirm everything in writing on
                WhatsApp before work starts.
              </p>

              <p className="sr-only" role="status" aria-live="polite">
                {liveTotalText}
              </p>
            </div>
          </div>
        </div>

        {hasItems && (
          <div className="quote-bar-in sticky bottom-3 z-30 mt-5 rounded-2xl border border-hairline bg-white p-3 shadow-frame lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted">{headlineLabel}</p>
                <p className="font-mono text-lg font-bold leading-tight tabular-nums text-ink">
                  {formatINR(headlineAmount)}
                  {headlineSuffix && (
                    <span className="ml-0.5 text-xs font-semibold text-muted">/mo</span>
                  )}
                </p>
              </div>
              <a
                href="#quote-summary"
                className="btn-press inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-forest-700 px-4 text-sm font-semibold text-white hover:bg-forest-800"
              >
                <span>Review estimate</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
