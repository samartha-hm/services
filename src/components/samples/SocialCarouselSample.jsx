import { Bookmark, Heart, MessageCircle, Send } from 'lucide-react';

/**
 * Sample concept: 5-slide Instagram carousel template.
 * Fictional brand "@bloomandbatter". Decorative only.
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

      {/* Front slide */}
      <div className="absolute left-1/2 top-[52%] z-20 flex h-[62cqw] w-[62cqw] -translate-x-1/2 -translate-y-1/2 -rotate-1 flex-col rounded-[3.2cqw] bg-[#FBF7EE] p-[4.6cqw] text-[#161713] shadow-[0_18px_38px_-12px_rgba(7,27,17,0.55)] ring-1 ring-[#DED3BD]">
        <div className="flex items-center justify-between gap-[2cqw]">
          <div className="flex min-w-0 items-center gap-[1.8cqw]">
            <span className="flex h-[5.6cqw] w-[5.6cqw] shrink-0 items-center justify-center rounded-full bg-[#15452C] font-display text-[2.9cqw] font-bold text-[#F7F5EF]">
              B
            </span>
            <span className="truncate text-[2.65cqw] font-semibold tracking-[-0.01em] text-[#161713]">
              bloomandbatter
            </span>
          </div>
          <span className="rounded-full border border-[#D9CDB6] bg-white px-[2.2cqw] py-[0.8cqw] font-mono text-[2.05cqw] font-semibold text-[#55524A]">
            1 / 5
          </span>
        </div>

        <div className="mt-[4.4cqw]">
          <span className="font-mono text-[2.1cqw] font-bold uppercase tracking-[0.18em] text-[#7C4F17]">
            For local cafés
          </span>
          <p className="mt-[1.4cqw] font-display text-[5.9cqw] font-bold leading-[0.98] tracking-[-0.03em] text-[#0F3422]">
            3 fixes your café site{' '}
            <span className="relative inline-block">
              needs
              <span className="absolute -bottom-[0.5cqw] left-0 h-[1.1cqw] w-full -rotate-1 bg-[#E9BA66]" />
            </span>
          </p>
        </div>

        <ul className="mt-[3.6cqw] space-y-[2cqw]">
          {[
            ['01', 'Orders straight to WhatsApp'],
            ['02', 'A menu that filters itself'],
            ['03', 'Live open / closed timings'],
          ].map(([number, text]) => (
            <li key={number} className="flex items-center gap-[2cqw]">
              <span className="flex h-[4.4cqw] w-[4.4cqw] shrink-0 items-center justify-center rounded-full border border-[#C9BFA9] bg-white font-mono text-[2.05cqw] font-bold text-[#15452C]">
                {number}
              </span>
              <span className="text-[3.05cqw] font-medium leading-tight text-[#161713]">
                {text}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-[2cqw] border-t border-[#E6DDCD] pt-[3cqw]">
          <div className="flex items-center gap-[1.2cqw]">
            <span className="h-[1.6cqw] w-[5cqw] rounded-full bg-[#15452C]" />
            <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
            <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
            <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
            <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#D8CDB9]" />
          </div>
          <span className="font-mono text-[2.05cqw] font-bold uppercase tracking-[0.14em] text-[#7C4F17]">
            Save for later
          </span>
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
