import { useRef, useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/links';

const SERVICE_OPTIONS = [
  'Web Development',
  'Social Media Management',
  'Graphic Design',
  'Video Editing',
  'Combined Bundle / Not Sure',
];

export default function ContactSection({ onNotify }) {
  const [name, setName] = useState('');
  const [service, setService] = useState('Web Development');
  const [notes, setNotes] = useState('');
  const [touchedName, setTouchedName] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const nameInputRef = useRef(null);

  const trimmedName = name.trim();
  const showNameError = (touchedName || submitAttempted) && trimmedName.length === 0;
  const nameErrorMessage = showNameError ? 'Please enter your name or business name.' : '';

  function buildMessageBody() {
    return [
      `Hi! I'm ${trimmedName}.`,
      `I'm looking for help with: ${service}.`,
      notes.trim() ? `Project details: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  function validateForm() {
    setSubmitAttempted(true);
    if (!trimmedName) {
      nameInputRef.current?.focus();
      return false;
    }
    return true;
  }

  function handleWhatsAppSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    const url = buildWhatsAppUrl(SITE_CONFIG.whatsappNumberRaw, buildMessageBody());
    window.open(url, '_blank', 'noopener,noreferrer');
    onNotify?.('Opening WhatsApp with your enquiry details.');
  }

  function handleEmailClick() {
    if (!validateForm()) return;

    const url = buildMailtoUrl(
      SITE_CONFIG.email,
      `Project Enquiry (${service}) — ${trimmedName}`,
      buildMessageBody()
    );
    window.location.href = url;
    onNotify?.('Opening your email app with your enquiry.');
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F1EFE9]">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Get in touch</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Tell us what you want to build or promote. Reach out directly on WhatsApp, call us,
              email us, or send a short note using the form.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={buildWhatsAppUrl(
                  SITE_CONFIG.whatsappNumberRaw,
                  "Hi! I'd like to enquire about your services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-forest-700"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-muted">WhatsApp (Fastest)</span>
                  <span className="block font-mono text-sm font-semibold text-ink">
                    {SITE_CONFIG.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`tel:+${SITE_CONFIG.phoneSecondaryRaw}`}
                className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-forest-700"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stoneband text-ink">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-muted">Direct Phone</span>
                  <span className="block font-mono text-sm font-semibold text-ink">
                    {SITE_CONFIG.phoneSecondaryDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-forest-700"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stoneband text-ink">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-muted">Email</span>
                  <span className="block truncate text-sm font-semibold text-ink">
                    {SITE_CONFIG.email}
                  </span>
                </div>
              </a>
            </div>

            <p className="mt-5 text-xs text-muted">{SITE_CONFIG.availabilityNote}</p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <form
              aria-labelledby="contact-form-heading"
              noValidate
              onSubmit={handleWhatsAppSubmit}
              className="rounded-xl border border-hairline bg-white p-6 sm:p-8"
            >
              <h3 id="contact-form-heading" className="text-lg font-bold tracking-tight text-ink">
                Send a quick message
              </h3>
              <p className="mt-1 text-sm text-muted">
                This prepares a clean message for WhatsApp or your email app — no sign-up needed.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">
                    Your Name / Business Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setTouchedName(true)}
                    aria-invalid={showNameError ? 'true' : undefined}
                    aria-describedby={showNameError ? 'contact-name-error' : undefined}
                    placeholder="e.g. Rahul Sharma / Aroma Cafe"
                    className={`mt-1.5 w-full min-h-[48px] rounded-lg border bg-white px-3.5 text-base text-ink placeholder:text-[#66655E] ${
                      showNameError ? 'border-[#B91C1C]' : 'border-[#C9C4B8]'
                    }`}
                  />
                  {showNameError && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                      {nameErrorMessage}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    What do you need help with?
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {SERVICE_OPTIONS.map((option) => {
                      const selected = service === option;
                      return (
                        <label
                          key={option}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                            selected
                              ? 'border-forest-700 bg-forest-50 text-forest-800'
                              : 'border-[#C9C4B8] bg-white text-ink hover:bg-[#F8F7F3]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="service"
                            value={option}
                            checked={selected}
                            onChange={() => setService(option)}
                            className="h-4 w-4 accent-[#14532D]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="contact-notes" className="block text-sm font-semibold text-ink">
                    Tell us briefly about your project{' '}
                    <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="contact-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share what your business does, any website/Instagram link, or what timeline you have in mind..."
                    className="mt-1.5 w-full rounded-lg border border-[#C9C4B8] bg-white p-3.5 text-base text-ink placeholder:text-[#66655E]"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto sm:flex-1 min-h-[48px] items-center justify-center gap-2 rounded-lg bg-forest-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEmailClick}
                    className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#C9C4B8] bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-stoneband"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Or Send via Email</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
