import { Lock } from 'lucide-react';
import eventPhoto from '../../assets/samples/event.webp';

const DAYS = [
  { day: 'Fri 21', title: 'Opening sets' },
  { day: 'Sat 22', title: 'Main stage' },
  { day: 'Sun 23', title: 'Slow brunch' },
];

const BARS = [0.5, 0.95, 0.5, 1.15, 0.5, 0.8, 0.5];

/**
 * Sample concept: festival event website + RSVP + 3-day pass.
 * Fictional event "Sundown Weekender". Decorative only.
 * Stock photo: Unsplash (free license) — self-hosted in src/assets/samples/event.webp.
 */
export default function EventSiteSample() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#141A2B]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(247,245,239,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(247,245,239,0.055) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
      }}
    >
      <span className="absolute -left-[12cqw] -top-[10cqw] h-[48cqw] w-[48cqw] rounded-full bg-[#FF8A5B]/20 blur-[8cqw]" />
      <span className="absolute -bottom-[16cqw] -right-[12cqw] h-[46cqw] w-[46cqw] rounded-full bg-[#E9BA66]/15 blur-[8cqw]" />

      {/* Sparkles */}
      <svg viewBox="0 0 24 24" className="absolute right-[8cqw] top-[8cqw] h-[3.4cqw] w-[3.4cqw]">
        <path d="M12 0l2.7 9.3L24 12l-9.3 2.7L12 24l-2.7-9.3L0 12l9.3-2.7z" fill="#FF8A5B" />
      </svg>
      <svg viewBox="0 0 24 24" className="absolute left-[7cqw] top-[9cqw] h-[2cqw] w-[2cqw]">
        <path d="M12 0l2.7 9.3L24 12l-9.3 2.7L12 24l-2.7-9.3L0 12l9.3-2.7z" fill="#E9BA66" />
      </svg>
      <span className="absolute left-[11cqw] top-[30cqw] h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#FF8A5B]/80" />

      {/* Browser / event site */}
      <div className="absolute left-1/2 top-[45%] z-10 w-[84cqw] -translate-x-1/2 -translate-y-1/2 -rotate-[1deg] overflow-hidden rounded-[2.8cqw] bg-[#F7F5EF] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
        {/* Browser chrome */}
        <div className="flex items-center gap-[1.3cqw] border-b border-[#E2DDD2] bg-[#EFEAE0] px-[3cqw] py-[1.9cqw]">
          <span className="flex shrink-0 items-center gap-[1cqw]">
            <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#D98B7C]" />
            <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#E9BA66]" />
            <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#5E9A7B]" />
          </span>
          <span className="flex min-w-0 flex-1 items-center justify-center gap-[1cqw] rounded-full bg-white px-[2.4cqw] py-[0.75cqw] font-mono text-[1.85cqw] font-medium text-[#55524A]">
            <Lock className="h-[1.9cqw] w-[1.9cqw] shrink-0" strokeWidth={2.4} />
            <span className="truncate">sundown weekender · rsvp</span>
          </span>
          <span className="w-[6.5cqw] shrink-0" />
        </div>

        {/* Hero */}
        <div className="relative overflow-hidden bg-[#1B2438] px-[4cqw] pb-[4.4cqw] pt-[3.2cqw] text-[#F7F5EF]">
          <img
            src={eventPhoto}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[center_62%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(18,24,40,0.96)_0%,rgba(18,24,40,0.86)_44%,rgba(18,24,40,0.38)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(180deg,rgba(18,24,40,0)_0%,rgba(18,24,40,0.72)_100%)]" />

          <div className="relative">
            <div className="flex items-center justify-between font-mono text-[1.75cqw] font-semibold uppercase tracking-[0.14em]">
              <span className="flex items-center gap-[1cqw]">
                <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#FF8A5B]" />
                Sundown
              </span>
              <span className="text-[#E6EFE8]">Line-up · Stay</span>
            </div>

            <div className="relative mt-[5.4cqw]">
              <div className="relative">
                <span className="inline-flex items-center rounded-full bg-[#E9BA66] px-[2.2cqw] py-[0.95cqw] font-mono text-[1.85cqw] font-bold uppercase tracking-[0.14em] text-[#151B2C]">
                  21–23 Nov · Goa
                </span>
                <p className="mt-[2.4cqw] font-display text-[10.4cqw] font-bold leading-[0.8] tracking-[-0.045em] drop-shadow-[0_2cqw_6cqw_rgba(0,0,0,0.5)]">
                  Sun
                  <br />
                  <span className="text-[#FF8A5B]">down</span>
                </p>
                <p className="mt-[2cqw] max-w-[46cqw] text-[2.45cqw] font-medium leading-snug text-[#E9F0EA]">
                  3 days of music, food &amp; slow mornings by the sea.
                </p>
                <span className="mt-[3.2cqw] inline-flex items-center gap-[1cqw] rounded-full bg-[#FF8A5B] px-[3cqw] py-[1.5cqw] font-mono text-[2.05cqw] font-bold uppercase tracking-[0.1em] text-[#151B2C]">
                  RSVP on WhatsApp
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule strip */}
        <div className="grid grid-cols-3 gap-[1.8cqw] px-[4cqw] py-[3.2cqw]">
          {DAYS.map(({ day, title }) => (
            <div
              key={day}
              className="rounded-[1.6cqw] border border-[#E2DDD2] bg-white px-[2.2cqw] py-[2.1cqw]"
            >
              <p className="font-mono text-[1.7cqw] font-bold uppercase tracking-[0.14em] text-[#7C4F17]">
                {day}
              </p>
              <p className="mt-[0.8cqw] font-display text-[2.35cqw] font-bold leading-tight tracking-[-0.02em] text-[#161713]">
                {title}
              </p>
              <span className="mt-[1.6cqw] block h-[0.5cqw] w-[7cqw] rounded-full bg-[#E9BA66]" />
            </div>
          ))}
        </div>
      </div>

      {/* Floating 3-day pass stub */}
      <div className="absolute bottom-[6.4cqw] right-[6cqw] z-20 flex h-[21cqw] w-[42cqw] rotate-[5deg] overflow-hidden rounded-[2.2cqw] bg-[#FF8A5B] text-[#151B2C] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)]">
        <div className="flex flex-1 flex-col justify-between p-[2.6cqw] pr-[2cqw]">
          <span className="font-mono text-[1.7cqw] font-bold uppercase tracking-[0.18em]">
            3-day pass
          </span>
          <span className="font-display text-[4.1cqw] font-bold leading-[0.92] tracking-[-0.03em]">
            Sundown
            <br />
            Weekender
          </span>
          <span className="font-mono text-[1.65cqw] font-semibold uppercase tracking-[0.12em]">
            21–23 Nov · Goa
          </span>
        </div>

        <div className="relative flex w-[9.6cqw] shrink-0 items-center justify-center border-l border-dashed border-[#151B2C]/50">
          <span className="absolute -left-[1.15cqw] -top-[1.15cqw] h-[2.3cqw] w-[2.3cqw] rounded-full bg-[#141A2B]" />
          <span className="absolute -bottom-[1.15cqw] -left-[1.15cqw] h-[2.3cqw] w-[2.3cqw] rounded-full bg-[#141A2B]" />
          <span className="flex h-[11.5cqw] items-stretch gap-[0.45cqw]">
            {BARS.map((width, index) => (
              <span
                key={index}
                style={{ width: `${width}cqw` }}
                className="rounded-[0.25cqw] bg-[#151B2C]"
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
