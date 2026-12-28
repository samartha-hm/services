import BirthdayInviteSample from './samples/BirthdayInviteSample';
import BrandBoardSample from './samples/BrandBoardSample';
import EventSiteSample from './samples/EventSiteSample';
import ReelCoverSample from './samples/ReelCoverSample';
import SocialCarouselSample from './samples/SocialCarouselSample';
import WeddingInviteSample from './samples/WeddingInviteSample';

/**
 * Clearly-labelled sample concepts designed in-house.
 * These are NOT client projects and use fictional names/brands.
 */
const CONCEPTS = [
  {
    id: 'wedding-invite',
    label: 'E-invite',
    title: 'Tinku & Rinku wedding invite',
    blurb: 'A photo-led luxury arch invite with dates, venue and an RSVP prompt.',
    Art: WeddingInviteSample,
  },
  {
    id: 'social-carousel',
    label: 'Social carousel',
    title: 'Bloom & Batter — 5-slide carousel',
    blurb: 'A swipeable launch series with cover, numbered list and CTA.',
    Art: SocialCarouselSample,
  },
  {
    id: 'reel-cover',
    label: 'Reel cover',
    title: 'Night Market — 9:16 reel cover',
    blurb: 'A thumb-stopping cover frame with captions, audio and timeline.',
    Art: ReelCoverSample,
  },
  {
    id: 'brand-board',
    label: 'Brand identity',
    title: 'Kettle & Co. — identity board',
    blurb: 'Poster, visiting card, palette and stamp in one tidy system.',
    Art: BrandBoardSample,
  },
  {
    id: 'birthday-invite',
    label: 'Invite',
    title: "Roohi's first birthday invite",
    blurb: 'Playful arch invite with balloons, map link and RSVP button.',
    Art: BirthdayInviteSample,
  },
  {
    id: 'event-site',
    label: 'Event website',
    title: 'Sundown Weekender — festival site',
    blurb: 'Hero, 3-day schedule, RSVP and a 3-day pass that feels real.',
    Art: EventSiteSample,
  },
];

export default function SampleConcepts() {
  return (
    <div className="mt-14 border-t border-white/10 pt-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ochre-300">
            Sample concepts · not client work
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
            Crafted in-house. Ready to make yours.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-paper/70 sm:text-base">
            Six original concepts across invites, social, reels, branding and event sites — every
            name, colour and line can be swapped for yours.
          </p>
        </div>

        <p className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-ochre-300/35 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ochre-200">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ochre-300" />6 concepts
          · all swappable
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CONCEPTS.map(({ id, label, title, blurb, Art }, index) => (
          <li
            key={id}
            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-paper text-ink shadow-card"
          >
            <div
              aria-hidden="true"
              className="relative aspect-[4/5] overflow-hidden [container-type:inline-size]"
            >
              <Art />
            </div>

            <div className="flex flex-1 flex-col border-t border-hairline px-4 py-4 sm:px-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
                  Sample concept · {label}
                </p>
                <span className="font-mono text-[10px] font-medium text-muted" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-1.5 font-display text-[1.05rem] font-bold leading-snug tracking-[-0.01em] text-ink">
                {title}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{blurb}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs leading-relaxed text-paper/60">
        Fictional names &amp; brands — designed in-house only to show the style. For work tailored to
        your industry or occasion, ask for samples on WhatsApp.
      </p>
    </div>
  );
}
