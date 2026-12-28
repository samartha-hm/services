import { Bookmark, Heart, MessageCircle, Send } from 'lucide-react';
import carouselPhoto from '../../assets/samples/carousel.webp';

/**
 * Sample concept: 5-slide Instagram carousel template.
 * Fictional brand "@bloomandbatter". Decorative only.
 * Stock photo: Unsplash (free license) — self-hosted in src/assets/samples/carousel.webp.
 */
export default function SocialCarouselSample() {
  return (
    <div
      className="absolute inset-0 bg-[#EADFC9]"
      style={{
        backgroundImage: 'radial-gradient(rgba(15, 52, 34, 0.18) 1px, transparent 1px)',
        backgroundSize: '13px 13px',
      }}
    >
      {/* Back-left slide — mustard cover */}
      <div className="absolute left-[2cqw] top-[16cqw] flex h-[46cqw] w-[46cqw] -rotate-[8deg] flex-col justify-between rounded-[2.8cqw] bg-[#E9BA66] p-[4cqw] text-[#0B2819] shadow-[0_12px_26px_-10px_rgba(7,27,17,0.45)]">
        <div>
          <span className="block font-mono text-[2.3cqw] font-bold uppercase tracking-[0.18em]">
            Swipe →
          </span>
          <span className="mt-[1.8cqw] block font-display text-[8.6cqw] font-bold leading-[0.9] tracking-[-0.04em]">
            3 fixes
          </span>
        </div>
        <span className="flex h-[7.4cqw] w-[7.4cqw] items-center justify-center rounded-full bg-[#0B2819] font-display text-[4.2cqw] font-bold leading-none text-[#F7F5EF]">
          →
        </span>
      </div>

      {/* Back-right slide — dark quote card */}
      <div className="absolute bottom-[7cqw] right-[3cqw] flex h-[44cqw] w-[44cqw] rotate-[7deg] flex-col justify-end rounded-[2.8cqw] bg-[#0F3422] p-[4cqw] text-[#F7F5EF] shadow-[0_12px_26px_-10px_rgba(7,27,17,0.55)]">
        <span
          aria-hidden="true"
          className="absolute right-[3.4cqw] top-[2cqw] font-display text-[15cqw] font-bold leading-[0.6] text-[#E9BA66]"
        >
          &ldquo;
        </span>
        <span className="font-mono text-[1.9cqw] font-semibold uppercase tracking-[0.14em] text-[#BDD5C1]">
          Swipe for the menu →
        </span>
        <span className="mt-[1.2cqw] font-display text-[4.3cqw] font-bold leading-[1.05] tracking-[-0.02em]">
          Fresh bakes.
          <br />
          <span className="text-[#E9BA66]">Slow mornings.</span>
        </span>
      </div>

      {/* Front slide — photo cover */}
      <div className="absolute left-1/2 top-[52%] z-20 flex h-[64cqw] w-[62cqw] -translate-x-1/2 -translate-y-1/2 -rotate-1 flex-col overflow-hidden rounded-[3.2cqw] bg-[#FBF7EE] text-[#161713] shadow-[0_18px_38px_-12px_rgba(7,27,17,0.55)] ring-1 ring-[#DED3BD]">
        <div className="relative h-[55%] shrink-0 overflow-hidden bg-[#0F3422]">
          <img
            src={carouselPhoto}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,17,0.72)_0%,rgba(7,27,17,0.1)_46%,rgba(7,27,17,0.5)_100%)]" />

          <div className="absolute inset-x-[3.4cqw] top-[3.2cqw] flex items-center justify-between gap-[2cqw]">
            <div className="flex min-w-0 items-center gap-[1.8cqw]">
              <span className="flex h-[5.6cqw] w-[5.6cqw] shrink-0 items-center justify-center rounded-full bg-[#E9BA66] font-display text-[2.9cqw] font-bold text-[#0B2819]">
                B
              </span>
              <span className="truncate text-[2.65cqw] font-semibold tracking-[-0.01em] text-[#FBF7EE]">
                bloomandbatter
              </span>
            </div>
            <span className="rounded-full border border-white/25 bg-[#0B2819]/70 px-[2.2cqw] py-[0.8cqw] font-mono text-[2.05cqw] font-semibold text-[#F7F5EF]">
              1 / 5
            </span>
          </div>

          <span className="absolute bottom-[2.6cqw] left-[3.4cqw] inline-flex items-center rounded-full bg-[#E9BA66] px-[2.2cqw] py-[0.9cqw] font-mono text-[1.9cqw] font-bold uppercase tracking-[0.12em] text-[#0B2819]">
            New drop
          </span>
          <span className="absolute bottom-[2.6cqw] right-[3.4cqw] inline-flex items-center rounded-full bg-[#FBF7EE] px-[2.2cqw] py-[0.9cqw] font-mono text-[1.9cqw] font-bold text-[#15452C]">
            ₹180
          </span>
        </div>

        <div className="flex flex-1 flex-col px-[3.8cqw] pb-[3.2cqw] pt-[3.2cqw]">
          <span className="font-mono text-[1.95cqw] font-bold uppercase tracking-[0.18em] text-[#7C4F17]">
            Fresh from the oven
          </span>
          <p className="mt-[1.2cqw] font-display text-[5.3cqw] font-bold leading-[0.98] tracking-[-0.03em] text-[#0F3422]">
            Pistachio croissants are{' '}
            <span className="relative inline-block">
              back
              <span className="absolute -bottom-[0.4cqw] left-0 h-[1cqw] w-full -rotate-1 bg-[#E9BA66]" />
            </span>
            .
          </p>

          <div className="mt-auto flex items-center justify-between gap-[2cqw] border-t border-[#E6DDCD] pt-[2.4cqw]">
            <div className="flex items-center gap-[1.2cqw]">
              <span className="h-[1.6cqw] w-[5cqw] rounded-full bg-[#15452C]" />
              <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
              <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
              <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
              <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
            </div>
            <span className="font-mono text-[1.85cqw] font-bold uppercase tracking-[0.1em] text-[#15452C]">
              Order on WhatsApp →
            </span>
          </div>
        </div>
      </div>

      {/* Floating engagement bar */}
      <div className="absolute bottom-[8.6cqw] left-[8cqw] z-30 flex -rotate-2 items-center gap-[3.2cqw] rounded-full bg-[#0B2819] px-[3.6cqw] py-[2.2cqw] text-[#F7F5EF] shadow-[0_10px_22px_-8px_rgba(7,27,17,0.6)]">
        <Heart className="h-[3.2cqw] w-[3.2cqw] text-[#E9BA66]" strokeWidth={2.4} />
        <MessageCircle className="h-[3.2cqw] w-[3.2cqw] text-[#F7F5EF]" strokeWidth={2.2} />
        <Send className="h-[3.1cqw] w-[3.1cqw] text-[#F7F5EF]" strokeWidth={2.2} />
        <Bookmark className="h-[3.2cqw] w-[3.2cqw] text-[#F7F5EF]" strokeWidth={2.2} />
      </div>

      {/* Small accent sticker */}
      <span className="absolute right-[7cqw] top-[9cqw] z-30 inline-flex rotate-[5deg] items-center rounded-full bg-[#FBF7EE] px-[2.6cqw] py-[1.4cqw] font-mono text-[2.1cqw] font-bold uppercase tracking-[0.16em] text-[#15452C] shadow-[0_6px_14px_-6px_rgba(7,27,17,0.4)] ring-1 ring-[#E1D6C0]">
        Carousel · 5 slides
      </span>
    </div>
  );
}
