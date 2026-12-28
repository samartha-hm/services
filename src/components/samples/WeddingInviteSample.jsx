/**
 * Sample concept: luxury arch wedding e-invite.
 * Fictional cartoon-style names & venue details. Decorative only (aria-hidden parent).
 * Stock photo: Unsplash (free license) — self-hosted in src/assets/samples/wedding.webp.
 */
import weddingPhoto from '../../assets/samples/wedding.webp';

export default function WeddingInviteSample() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0E251B]">
      {/* Full-bleed wedding photo, tinted to sit under the invite */}
      <img
        src={weddingPhoto}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-[1.16] object-cover object-[60%_44%]"
      />
      <div className="absolute inset-0 bg-[#081711]/45" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,12,0.62)_0%,rgba(6,18,12,0.12)_38%,rgba(6,18,12,0.74)_100%)]" />

      {/* Ambient glow & concentric rings */}
      <span className="absolute -right-[16cqw] -top-[14cqw] h-[58cqw] w-[58cqw] rounded-full bg-[#E9BA66]/15 blur-[7cqw]" />
      <span className="absolute -bottom-[22cqw] -left-[18cqw] h-[64cqw] w-[64cqw] rounded-full border border-[#E9BA66]/20" />
      <span className="absolute -bottom-[13cqw] -left-[9cqw] h-[46cqw] w-[46cqw] rounded-full border border-[#E9BA66]/10" />

      {/* Botanical line-art sprigs */}
      <svg
        viewBox="0 0 120 170"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.4"
        className="absolute -left-[3cqw] -top-[3cqw] h-[48cqw] w-[34cqw] text-[#E9BA66]/50"
      >
        <path d="M14 160 C 28 108, 48 62, 98 14" />
        <path d="M35 120 C 16 108, 10 86, 18 68 C 38 80, 45 100, 35 120 Z" />
        <path d="M51 92 C 66 98, 80 92, 88 78 C 70 70, 56 76, 51 92 Z" />
        <path d="M63 68 C 48 58, 42 40, 48 24 C 66 34, 72 52, 63 68 Z" />
        <path d="M80 44 C 92 48, 103 42, 109 30 C 96 24, 85 30, 80 44 Z" />
      </svg>
      <svg
        viewBox="0 0 120 170"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.4"
        className="absolute -bottom-[4cqw] -right-[3cqw] h-[40cqw] w-[28cqw] rotate-180 text-[#E9BA66]/40"
      >
        <path d="M14 160 C 28 108, 48 62, 98 14" />
        <path d="M35 120 C 16 108, 10 86, 18 68 C 38 80, 45 100, 35 120 Z" />
        <path d="M51 92 C 66 98, 80 92, 88 78 C 70 70, 56 76, 51 92 Z" />
        <path d="M63 68 C 48 58, 42 40, 48 24 C 66 34, 72 52, 63 68 Z" />
      </svg>

      {/* Arch invitation card */}
      <div className="absolute left-1/2 top-[47%] w-[62cqw] -translate-x-1/2 -translate-y-1/2">
        <div className="overflow-hidden rounded-b-[3.2cqw] rounded-t-[32cqw] bg-[#FBF7EE] p-[2.2cqw] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)] ring-1 ring-[#C9A15B]">
          <div className="rounded-b-[2cqw] rounded-t-[29.5cqw] border border-[#C9A15B]/80 px-[4.6cqw] pb-[6.4cqw] pt-[10.6cqw] text-center">
            <p className="font-mono text-[2.35cqw] font-semibold uppercase tracking-[0.24em] text-[#7C4F17]">
              Together with families
            </p>

            <p className="mt-[3.2cqw] font-display text-[11.4cqw] font-bold leading-[0.86] tracking-[-0.04em] text-[#0F3422]">
              Tinku
              <span className="mx-auto my-[1cqw] block font-display text-[6.4cqw] font-medium leading-none text-[#7C4F17]">
                &amp;
              </span>
              Rinku
            </p>

            <div className="mx-auto mt-[3.2cqw] flex w-[24cqw] items-center gap-[1.5cqw]">
              <span className="h-px flex-1 bg-[#C9A15B]" />
              <span className="h-[1.7cqw] w-[1.7cqw] rotate-45 border border-[#A8681D] bg-[#FBF7EE]" />
              <span className="h-px flex-1 bg-[#C9A15B]" />
            </div>

            <p className="mt-[3.4cqw] font-mono text-[2.65cqw] font-semibold uppercase tracking-[0.18em] text-[#15452C]">
              Friday · 14 Feb 2027
            </p>
            <p className="mt-[1.5cqw] text-[3.1cqw] font-medium leading-snug text-[#3B473C]">
              The Leela Palace, Bengaluru
            </p>

            <span className="mt-[4.2cqw] inline-flex items-center rounded-full bg-[#0F3422] px-[3.8cqw] py-[1.6cqw] font-mono text-[2.15cqw] font-semibold uppercase tracking-[0.16em] text-[#FBF4E7]">
              RSVP by 20 Jan
            </span>
          </div>
        </div>
      </div>

      {/* Gold monogram seal */}
      <div className="absolute bottom-[12.5cqw] right-[8.5cqw] flex h-[20cqw] w-[20cqw] -rotate-6 items-center justify-center rounded-full bg-[#E9BA66] text-center text-[#0B2819] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.55)]">
        <span className="absolute inset-[1.5cqw] rounded-full border border-dashed border-[#0B2819]/50" />
        <span className="font-display text-[3.4cqw] font-bold leading-[1.05] tracking-[-0.02em]">
          T &amp; R
          <span className="mt-[0.5cqw] block font-mono text-[2.05cqw] font-semibold tracking-[0.12em]">
            14·02·27
          </span>
        </span>
      </div>

      {/* Small diamond sparkles */}
      <span className="absolute left-[10cqw] top-[14cqw] h-[2.2cqw] w-[2.2cqw] rotate-45 border border-[#E9BA66]/70" />
      <span className="absolute bottom-[26cqw] left-[7cqw] h-[1.4cqw] w-[1.4cqw] rotate-45 bg-[#E9BA66]/70" />
      <span className="absolute right-[12cqw] top-[10cqw] h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#E9BA66]/70" />
    </div>
  );
}
