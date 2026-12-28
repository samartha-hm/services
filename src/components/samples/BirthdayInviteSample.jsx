/**
 * Sample concept: first-birthday digital invite.
 * Fictional name "Roohi". Decorative only.
 */
export default function BirthdayInviteSample() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F3D9C4]">
      {/* Sage arch */}
      <div className="absolute left-1/2 top-[7.5cqw] h-[103cqw] w-[82cqw] -translate-x-1/2 rounded-b-[7cqw] rounded-t-full bg-[#BFD5B7]" />

      {/* Confetti */}
      <span className="absolute left-[7cqw] top-[35cqw] h-[1.3cqw] w-[3cqw] rotate-[32deg] rounded-[0.3cqw] bg-[#D98B7C]" />
      <span className="absolute left-[13cqw] top-[59cqw] h-[2cqw] w-[2cqw] rounded-full bg-[#E9BA66]" />
      <span className="absolute bottom-[10cqw] left-[8cqw] h-[1.3cqw] w-[2.8cqw] -rotate-[24deg] rounded-[0.3cqw] bg-[#E9BA66]" />
      <span className="absolute right-[8cqw] top-[30cqw] h-[2.1cqw] w-[2.1cqw] rounded-full bg-[#5E9A7B]" />
      <span className="absolute right-[13cqw] top-[55cqw] h-[1.3cqw] w-[3cqw] -rotate-[28deg] rounded-[0.3cqw] bg-[#5E9A7B]" />
      <span className="absolute bottom-[18cqw] right-[7cqw] h-[1.2cqw] w-[2.6cqw] rotate-[40deg] rounded-[0.3cqw] bg-[#D98B7C]" />
      <span className="absolute left-[24cqw] top-[9cqw] h-[1.4cqw] w-[1.4cqw] rotate-45 border border-[#D98B7C]" />
      <span className="absolute right-[25cqw] top-[6.5cqw] h-[1.2cqw] w-[1.2cqw] rotate-45 bg-[#E9BA66]" />

      {/* Left balloon */}
      <div className="absolute left-[5.5cqw] top-[11cqw] z-10 flex w-[16cqw] -rotate-[7deg] flex-col items-center">
        <span className="relative block h-[19cqw] w-[16cqw] rounded-[50%_50%_48%_48%] bg-[#D98B7C] shadow-[inset_-3cqw_-3cqw_0_rgba(0,0,0,0.08)]">
          <span className="absolute left-[3.4cqw] top-[3cqw] h-[4.6cqw] w-[2.2cqw] rotate-[24deg] rounded-full bg-white/40" />
        </span>
        <span className="mt-[-0.4cqw] h-0 w-0 border-x-[1.5cqw] border-t-[2.2cqw] border-x-transparent border-t-[#B3685C]" />
        <span className="h-[10cqw] w-px bg-[#15452C]/40" />
      </div>

      {/* Right balloon */}
      <div className="absolute right-[6cqw] top-[15cqw] z-10 flex w-[14cqw] rotate-[7deg] flex-col items-center">
        <span className="relative block h-[17cqw] w-[14cqw] rounded-[50%_50%_48%_48%] bg-[#E9BA66] shadow-[inset_-3cqw_-3cqw_0_rgba(0,0,0,0.07)]">
          <span className="absolute left-[3cqw] top-[2.6cqw] h-[4.2cqw] w-[2cqw] rotate-[24deg] rounded-full bg-white/45" />
        </span>
        <span className="mt-[-0.4cqw] h-0 w-0 border-x-[1.3cqw] border-t-[2cqw] border-x-transparent border-t-[#BE9235]" />
        <span className="h-[8.5cqw] w-px bg-[#15452C]/40" />
      </div>

      {/* Invite card */}
      <div className="absolute left-1/2 top-[56.5%] z-20 w-[67cqw] -translate-x-1/2 -translate-y-1/2 -rotate-1">
        <div className="relative rounded-[4.2cqw] bg-[#FFF9EF] px-[4.6cqw] pb-[5cqw] pt-[4.4cqw] text-center shadow-[0_18px_40px_-12px_rgba(116,68,36,0.45)] ring-1 ring-[#E7D3B8]">
          {/* Rainbow */}
          <svg viewBox="0 0 56 32" fill="none" className="mx-auto h-[13cqw] w-[26cqw]">
            <path d="M8 26a20 20 0 0 1 40 0" stroke="#D98B7C" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M13 26a15 15 0 0 1 30 0" stroke="#E9BA66" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M18 26a10 10 0 0 1 20 0" stroke="#5E9A7B" strokeWidth="3.6" strokeLinecap="round" />
            <g fill="#FFF9EF">
              <circle cx="8" cy="27.4" r="4" />
              <circle cx="13.4" cy="28.4" r="2.8" />
              <circle cx="48" cy="27.4" r="4" />
              <circle cx="42.6" cy="28.4" r="2.8" />
            </g>
          </svg>

          <p className="mt-[1.8cqw] font-mono text-[2.25cqw] font-bold uppercase tracking-[0.24em] text-[#8F3D21]">
            You&apos;re invited
          </p>

          <p className="mt-[1.6cqw] font-display text-[13.6cqw] font-bold leading-[0.84] tracking-[-0.045em] text-[#0F3422]">
            Roohi
          </p>
          <p className="mt-[1.4cqw] font-display text-[5.4cqw] font-bold leading-none tracking-[-0.02em] text-[#15452C]">
            turns <span className="text-[#7C4F17]">ONE</span>
          </p>

          <div className="mx-auto mt-[3cqw] flex items-center justify-center gap-[1.2cqw]">
            <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#D98B7C]" />
            <span className="h-[1.1cqw] w-[1.1cqw] rounded-full bg-[#E9BA66]" />
            <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#5E9A7B]" />
          </div>

          <p className="mt-[2.8cqw] font-mono text-[2.4cqw] font-bold uppercase tracking-[0.16em] text-[#15452C]">
            Sunday · 16 March
          </p>
          <p className="mt-[1.1cqw] text-[2.85cqw] font-medium leading-snug text-[#3B473C]">
            5 PM onwards · Cubbon Park, Bengaluru
          </p>

          <div className="mt-[3.6cqw] flex items-center justify-center gap-[1.4cqw]">
            <span className="inline-flex items-center rounded-full bg-[#15452C] px-[2.8cqw] py-[1.5cqw] font-mono text-[1.95cqw] font-bold uppercase tracking-[0.08em] text-[#FBF7EE]">
              RSVP on WhatsApp
            </span>
            <span className="inline-flex items-center rounded-full border border-[#15452C]/50 px-[2.4cqw] py-[1.4cqw] font-mono text-[1.95cqw] font-semibold uppercase tracking-[0.08em] text-[#15452C]">
              View map
            </span>
          </div>
        </div>

        {/* "1st birthday" sticker */}
        <div className="absolute -right-[4.5cqw] -top-[5.5cqw] z-30 flex h-[17cqw] w-[17cqw] rotate-[8deg] flex-col items-center justify-center rounded-full border-[0.6cqw] border-[#FFF9EF] bg-[#E9BA66] text-[#0B2819] shadow-[0_10px_20px_-8px_rgba(116,68,36,0.55)]">
          <span className="font-display text-[8.6cqw] font-bold leading-[0.72]">1</span>
          <span className="mt-[0.8cqw] font-mono text-[1.55cqw] font-bold uppercase leading-none tracking-[0.12em]">
            st birthday
          </span>
        </div>
      </div>
    </div>
  );
}
