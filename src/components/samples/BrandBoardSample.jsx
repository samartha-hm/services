/**
 * Sample concept: café brand identity board — poster, card & palette.
 * Fictional brand "Kettle & Co.". Decorative only.
 * Stock photo: Unsplash (free license) — self-hosted in src/assets/samples/brand.webp.
 */
import brandPhoto from '../../assets/samples/brand.webp';

export default function BrandBoardSample() {
  return (
    <div className="absolute inset-0 bg-[#E8C98E]">
      {/* Oversized geometry */}
      <span className="absolute -left-[18cqw] -top-[18cqw] h-[56cqw] w-[56cqw] rounded-full border-[5cqw] border-white/25" />
      <span className="absolute -bottom-[22cqw] right-[8cqw] h-[44cqw] w-[44cqw] rounded-full bg-[#0F3422]/10" />

      {/* Vertical micro type */}
      <span className="absolute right-[2.6cqw] top-[10cqw] font-mono text-[1.75cqw] font-semibold uppercase tracking-[0.24em] text-[#0B2819] [writing-mode:vertical-rl]">
        Brand kit · 01 · Kettle &amp; Co.
      </span>

      {/* Dark launch poster */}
      <div className="absolute left-[7cqw] top-[9.5cqw] z-10 flex h-[92cqw] w-[48cqw] -rotate-[3deg] flex-col rounded-[1.8cqw] bg-[#0B2819] p-[4.2cqw] text-[#F7F5EF] shadow-[0_16px_36px_-12px_rgba(7,27,17,0.65)]">
        <div className="flex items-center justify-between gap-[2cqw] font-mono text-[1.9cqw] font-semibold uppercase tracking-[0.14em]">
          <span className="text-[#E9BA66]">Kettle &amp; Co.</span>
          <span className="text-[#BDD5C1]">Est. 2026</span>
        </div>

        {/* Brand photo */}
        <div className="relative mt-[3.2cqw] h-[23cqw] overflow-hidden rounded-[1.2cqw]">
          <img
            src={brandPhoto}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,40,25,0.05)_40%,rgba(11,40,25,0.55)_100%)]" />
          <span className="absolute bottom-[1.6cqw] left-[2cqw] inline-flex items-center gap-[1cqw] rounded-full bg-[#E9BA66] px-[2cqw] py-[0.7cqw] font-mono text-[1.65cqw] font-bold uppercase tracking-[0.14em] text-[#0B2819]">
            <span className="h-[1.2cqw] w-[1.2cqw] rounded-full bg-[#0B2819]" />
            Fresh roast
          </span>
        </div>

        <p className="mt-[3.4cqw] font-display text-[9.2cqw] font-bold leading-[0.9] tracking-[-0.04em]">
          Good
          <br />
          mornings,
          <br />
          <span className="text-[#E9BA66]">slow.</span>
        </p>

        <p className="mt-[2.6cqw] text-[2.45cqw] font-medium leading-[1.45] text-[#DBE9DD]">
          Small-batch bakes &amp; filter coffee, made before sunrise in Bengaluru.
        </p>

        <div className="mt-auto flex items-center gap-[1.2cqw] pt-[3cqw]">
          <span className="h-[1.1cqw] flex-1 rounded-full bg-[#E9BA66]" />
          <span className="h-[1.1cqw] w-[6cqw] rounded-full bg-[#DBE9DD]" />
          <span className="h-[1.1cqw] w-[2.6cqw] rounded-full bg-[#5E9A7B]" />
        </div>
      </div>

      {/* Palette chip */}
      <div className="absolute right-[5.6cqw] top-[12cqw] z-20 flex -rotate-[3deg] items-center gap-[1.2cqw] rounded-full bg-[#FBF7EE] px-[2.2cqw] py-[1.5cqw] shadow-[0_8px_18px_-8px_rgba(7,27,17,0.45)]">
        <span className="h-[3.3cqw] w-[3.3cqw] rounded-full bg-[#0B2819]" />
        <span className="h-[3.3cqw] w-[3.3cqw] rounded-full bg-[#E9BA66] ring-1 ring-[#0B2819]/15" />
        <span className="h-[3.3cqw] w-[3.3cqw] rounded-full bg-[#5E9A7B]" />
        <span className="h-[3.3cqw] w-[3.3cqw] rounded-full bg-[#FBF7EE] ring-1 ring-[#0B2819]/20" />
      </div>

      {/* Business card */}
      <div className="absolute right-[5cqw] top-[39cqw] z-30 flex h-[31cqw] w-[39cqw] rotate-[5deg] flex-col justify-between rounded-[1.8cqw] bg-[#FBF7EE] p-[3.4cqw] text-[#0B2819] shadow-[0_14px_30px_-10px_rgba(7,27,17,0.55)] ring-1 ring-[#E5D8BF]">
        <div className="flex items-start justify-between gap-[2cqw]">
          <span className="font-display text-[12.5cqw] font-bold leading-[0.72] tracking-[-0.05em] text-[#0F3422]">
            K
          </span>
          <span className="pt-[0.6cqw] text-right font-mono text-[1.85cqw] font-semibold uppercase leading-[1.55] tracking-[0.12em] text-[#15452C]">
            Kettle &amp; Co.
            <br />
            <span className="text-[#7C4F17]">Small-batch bakery</span>
          </span>
        </div>
        <div className="flex items-center justify-between gap-[2cqw] border-t border-dashed border-[#C9BFA9] pt-[2.2cqw] font-mono text-[1.8cqw] font-semibold tracking-[0.06em] text-[#15452C]">
          <span>@kettleandco</span>
          <span className="rounded-full bg-[#0F3422] px-[2cqw] py-[0.7cqw] text-[1.6cqw] uppercase tracking-[0.12em] text-[#FBF4E7]">
            Bengaluru
          </span>
        </div>
      </div>

      {/* Round stamp */}
      <div className="absolute bottom-[10cqw] right-[10cqw] z-20 flex h-[17cqw] w-[17cqw] -rotate-[10deg] items-center justify-center rounded-full border-[0.5cqw] border-dashed border-[#0B2819] bg-[#E9BA66] text-center text-[#0B2819] shadow-[0_8px_16px_-8px_rgba(7,27,17,0.5)]">
        <span className="font-mono text-[1.8cqw] font-bold uppercase leading-[1.35] tracking-[0.12em]">
          Fresh
          <br />
          daily
          <br />
          · 6 AM ·
        </span>
      </div>
    </div>
  );
}
