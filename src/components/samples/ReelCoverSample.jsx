import reelPhoto from '../../assets/samples/reel.webp';

const WAVE = [40, 70, 55, 90, 60, 100, 75, 50, 85, 45, 65, 80];

/**
 * Sample concept: 9:16 reel cover + edit timeline.
 * Fictional event "Night Market". Decorative only.
 * Stock photo: Unsplash (free license) — self-hosted in src/assets/samples/reel.webp.
 */
export default function ReelCoverSample() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#080D0A]">
      {/* Ambient glow */}
      <span className="absolute left-[8cqw] top-[4cqw] h-[54cqw] w-[54cqw] rounded-full bg-[#E9BA66]/10 blur-[8cqw]" />
      <span className="absolute -bottom-[14cqw] right-[2cqw] h-[44cqw] w-[44cqw] rounded-full bg-[#2F7A55]/15 blur-[7cqw]" />

      {/* Top-left sticker */}
      <span className="absolute left-[3.6cqw] top-[8cqw] z-30 inline-flex -rotate-[4deg] items-center rounded-full bg-[#F7F5EF] px-[2.4cqw] py-[1.3cqw] font-mono text-[1.95cqw] font-bold uppercase tracking-[0.14em] text-[#0B2819] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.7)]">
        9:16 · Reel cover
      </span>

      {/* Phone / reel frame */}
      <div className="absolute left-1/2 top-1/2 h-[102cqw] w-[54cqw] -translate-x-1/2 -translate-y-1/2 -rotate-[2.2deg] overflow-hidden rounded-[5.8cqw] border-[1.2cqw] border-[#1C2B22] bg-[#0F2A1C] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)]">
        {/* Food photo cover */}
        <img
          src={reelPhoto}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,8,0.9)_0%,rgba(6,10,8,0.3)_22%,rgba(6,10,8,0.2)_40%,rgba(6,10,8,0.82)_66%,rgba(6,10,8,0.97)_100%)]" />

        {/* String lights */}
        <svg
          viewBox="0 0 100 26"
          fill="none"
          className="absolute inset-x-0 top-[10cqw] h-[18cqw] w-full"
        >
          <path d="M0 5 Q 25 17 50 9 T 100 7" stroke="#8A7A55" strokeWidth="0.7" />
          {[
            [11, 10.6],
            [27, 12.8],
            [43, 10.6],
            [59, 8.8],
            [75, 9.4],
            [91, 8.2],
          ].map(([cx, cy]) => (
            <g key={cx}>
              <circle cx={cx} cy={cy} r="2.8" fill="#F4C165" fillOpacity="0.22" />
              <circle cx={cx} cy={cy} r="1.35" fill="#FFDF9E" />
            </g>
          ))}
        </svg>

        {/* Dynamic island */}
        <span className="absolute left-1/2 top-[2.4cqw] h-[3.2cqw] w-[13cqw] -translate-x-1/2 rounded-full bg-[#060907]" />

        {/* Top reel UI */}
        <div className="absolute inset-x-[4.2cqw] top-[7.2cqw] flex items-center justify-between font-mono text-[1.95cqw] font-semibold uppercase tracking-[0.12em] text-[#F7F5EF]">
          <span>Reel · 0:12</span>
          <span className="rounded-full border border-white/25 bg-black/35 px-[1.8cqw] py-[0.6cqw] text-[1.7cqw] text-[#DCEADF]">
            4K · 9:16
          </span>
        </div>

        {/* Main cover typography */}
        <div className="absolute inset-x-[4.2cqw] top-[35cqw]">
          <span className="inline-flex items-center rounded-full bg-[#E9BA66] px-[2.3cqw] py-[1cqw] font-mono text-[1.95cqw] font-bold uppercase tracking-[0.12em] text-[#0B2819]">
            Every Friday · 7 PM
          </span>
          <p className="mt-[2.4cqw] font-display text-[12.4cqw] font-bold leading-[0.82] tracking-[-0.045em] text-[#F7F5EF] drop-shadow-[0_2cqw_6cqw_rgba(0,0,0,0.65)]">
            Night
            <br />
            <span className="text-[#E9BA66]">Market</span>
          </p>
          <p className="mt-[2.2cqw] text-[2.55cqw] font-medium leading-snug text-[#E4EDE6] drop-shadow-[0_1cqw_4cqw_rgba(0,0,0,0.7)]">
            Indiranagar · street food · live sets
          </p>
        </div>

        {/* Caption chip */}
        <div className="absolute inset-x-[4.2cqw] bottom-[21.4cqw] flex items-center gap-[1.6cqw] rounded-[1.8cqw] border border-white/15 bg-[#080D0A] px-[2.4cqw] py-[1.8cqw] shadow-[0_8px_16px_-8px_rgba(0,0,0,0.8)]">
          <span className="rounded-[0.6cqw] bg-[#E9BA66] px-[1.1cqw] py-[0.4cqw] font-mono text-[1.65cqw] font-bold text-[#0B2819]">
            CC
          </span>
          <span className="text-[2.45cqw] font-medium text-[#F7F5EF]">
            the best skewers in town →
          </span>
        </div>

        {/* Audio + progress */}
        <div className="absolute inset-x-[4.2cqw] bottom-[7.2cqw]">
          <div className="flex items-center justify-between gap-[2cqw]">
            <div className="flex h-[3.8cqw] flex-1 items-center gap-[0.6cqw]">
              {WAVE.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className="w-[0.65cqw] rounded-full bg-[#E7EFE9]"
                />
              ))}
            </div>
            <span className="font-mono text-[1.8cqw] font-semibold uppercase tracking-[0.1em] text-[#D6E2D9]">
              Original audio
            </span>
          </div>
          <span className="mt-[2cqw] block h-[0.7cqw] w-full overflow-hidden rounded-full bg-white/20">
            <span className="block h-full w-[42%] rounded-full bg-[#E9BA66]" />
          </span>
        </div>
      </div>

      {/* Floating edit timeline */}
      <div className="absolute bottom-[7.4cqw] right-[3.2cqw] z-20 w-[42cqw] -rotate-2 rounded-[2.2cqw] border border-white/15 bg-[#101A14] p-[2.5cqw] text-[#F7F5EF] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between font-mono text-[1.75cqw] font-semibold uppercase tracking-[0.1em] text-[#CFE0D3]">
          <span className="flex items-center gap-[0.9cqw] text-[#F7F5EF]">
            <span className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#E9BA66]" />
            Timeline
          </span>
          <span>00:30</span>
        </div>

        <div className="relative mt-[2cqw] space-y-[1.2cqw]">
          <div className="flex gap-[0.8cqw]">
            <span className="h-[3.2cqw] w-[44%] rounded-[0.7cqw] bg-[#E9BA66]" />
            <span className="h-[3.2cqw] w-[27%] rounded-[0.7cqw] bg-[#6FA889]" />
            <span className="h-[3.2cqw] w-[16%] rounded-[0.7cqw] bg-[#D98B6A]" />
            <span className="h-[3.2cqw] flex-1 rounded-[0.7cqw] bg-white/20" />
          </div>
          <div className="flex h-[4.4cqw] items-center gap-[0.55cqw] rounded-[0.8cqw] bg-white/[0.07] px-[1.4cqw]">
            {[35, 60, 80, 45, 95, 70, 50, 85, 40, 75, 55, 90, 60, 45, 70, 30].map(
              (height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className="w-[0.55cqw] rounded-full bg-[#BDD5C1]"
                />
              )
            )}
          </div>
          <span className="absolute bottom-[-1.4cqw] left-[56%] top-[-1.4cqw] w-[0.5cqw] rounded-full bg-[#F4C165]" />
          <span className="absolute left-[56%] top-[-2.6cqw] h-[2.2cqw] w-[2.2cqw] -translate-x-1/2 rotate-45 rounded-[0.3cqw] bg-[#F4C165]" />
        </div>
      </div>
    </div>
  );
}
