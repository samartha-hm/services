import { Heart, MessageCircle, Play } from 'lucide-react';

/**
 * Small decorative previews that show what each service delivers.
 * Purely visual: hidden from assistive tech.
 */
export default function ServicePreview({ kind, large = false }) {
  const heightClass = large ? 'h-44 sm:h-56' : 'h-36 sm:h-40';

  if (kind === 'web') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-xl border border-black/5 bg-[#E1ECE2] ${heightClass}`}
      >
        <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-forest-200/70" />
        <div className="absolute -bottom-12 left-6 h-28 w-28 rounded-full bg-ochre-100" />

        <div className="absolute inset-x-5 bottom-0 top-4 overflow-hidden rounded-t-xl border border-forest-700/15 border-b-0 bg-white shadow-sm sm:inset-x-7 sm:left-auto sm:right-6 sm:w-[74%]">
          <div className="flex items-center gap-1 border-b border-hairline bg-paper px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-forest-700/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-forest-700/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-forest-700/30" />
            <span className="ml-1.5 h-2 w-16 rounded-full bg-stoneband" />
          </div>
          <div className="p-3 sm:p-3.5">
            <div className="flex items-center justify-between">
              <span className="h-2 w-9 rounded-full bg-forest-700" />
              <span className="h-2 w-11 rounded-full bg-forest-700/20" />
            </div>
            <div className="mt-3 h-2.5 w-[78%] rounded-full bg-ink" />
            <div className="mt-1.5 h-2.5 w-[54%] rounded-full bg-ink/80" />
            <div className="mt-1.5 h-1.5 w-[66%] rounded-full bg-muted/30" />
            <div className="mt-3 flex items-center gap-1.5">
              <span className="inline-flex h-5 items-center rounded-full bg-forest-700 px-2.5 text-[9px] font-semibold leading-none text-white">
                Order now
              </span>
              <span className="inline-flex h-5 items-center rounded-full border border-forest-700/20 px-2.5 text-[9px] font-semibold leading-none text-forest-700">
                WhatsApp
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'social') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-xl border border-black/5 bg-[#F3E5CE] p-4 ${heightClass}`}
      >
        <div className="grid h-full grid-cols-3 grid-rows-2 gap-2">
          <div className="flex flex-col justify-between rounded-lg bg-white p-2 shadow-sm">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-forest-700 text-[8px] font-bold text-white">
              S
            </span>
            <div>
              <div className="h-1.5 w-4/5 rounded-full bg-ink/80" />
              <div className="mt-1 h-1.5 w-3/5 rounded-full bg-ink/25" />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg bg-forest-700 p-2 text-white shadow-sm">
            <span className="absolute -right-3 -top-3 h-10 w-10 rounded-full bg-ochre-300/90" />
            <div className="relative flex h-full flex-col justify-end">
              <div className="h-1.5 w-4/5 rounded-full bg-white/90" />
              <div className="mt-1 h-1.5 w-3/5 rounded-full bg-white/50" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg bg-ochre-300 p-2 shadow-sm">
            <div className="flex items-center justify-between">
              <Heart className="h-3 w-3 text-forest-900" />
              <span className="text-[8px] font-bold leading-none text-forest-900">1.2k</span>
            </div>
            <div>
              <div className="h-1.5 w-4/5 rounded-full bg-forest-900/80" />
              <div className="mt-1 h-1.5 w-1/2 rounded-full bg-forest-900/35" />
            </div>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-[#17231C] text-white shadow-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-ink">
              <Play className="ml-0.5 h-3 w-3 fill-current" />
            </span>
            <span className="absolute bottom-1.5 left-2 right-2 h-1 rounded-full bg-white/25" />
          </div>

          <div className="flex flex-col justify-between rounded-lg bg-white p-2 shadow-sm">
            <div className="h-7 rounded bg-forest-100" />
            <div className="flex items-center gap-1 text-[8px] font-semibold text-muted">
              <MessageCircle className="h-2.5 w-2.5" />
              <span>Reel</span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg bg-[#D8E7D9] p-2 shadow-sm">
            <span className="absolute -bottom-3 -right-3 h-12 w-12 rounded-full bg-forest-700" />
            <div className="relative flex h-full flex-col justify-start">
              <div className="h-1.5 w-3/4 rounded-full bg-forest-800" />
              <div className="mt-1 h-1.5 w-1/2 rounded-full bg-forest-800/35" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'design') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-xl border border-black/5 bg-[#EAE4D8] ${heightClass}`}
      >
        <div className="absolute left-1/2 top-1/2 flex h-[88%] w-[34%] -translate-x-[92%] -translate-y-1/2 -rotate-6 items-start justify-between rounded-lg bg-forest-700 p-3 shadow-md">
          <span className="font-display text-3xl font-bold leading-none text-paper">Aa</span>
          <span className="mt-1 h-2 w-2 rounded-full bg-ochre-300" />
        </div>

        <div className="absolute left-1/2 top-1/2 flex h-[88%] w-[34%] -translate-x-[4%] -translate-y-1/2 rotate-6 flex-col justify-between rounded-lg bg-white p-3 shadow-md">
          <div>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ochre-300 font-display text-sm font-bold text-forest-950">
              S
            </span>
            <div className="mt-2 h-1.5 w-4/5 rounded-full bg-ink/80" />
            <div className="mt-1 h-1.5 w-3/5 rounded-full bg-ink/25" />
          </div>
          <div className="flex items-center gap-1">
            <span className="h-3 w-3 rounded-full bg-forest-700" />
            <span className="h-3 w-3 rounded-full bg-ochre-300" />
            <span className="h-3 w-3 rounded-full bg-stoneband" />
            <span className="h-3 w-3 rounded-full bg-ink" />
          </div>
        </div>

        <div className="absolute bottom-4 right-4 flex -rotate-3 items-center gap-1.5 rounded-lg bg-paper px-2.5 py-1.5 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-forest-600" />
          <span className="font-mono text-[9px] font-semibold text-ink">brand kit</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-black/5 bg-[#0F2419] p-4 ${heightClass}`}
    >
      <div className="flex h-full items-center gap-4">
        <div className="relative aspect-[9/16] h-full shrink-0 overflow-hidden rounded-lg border border-white/15 bg-gradient-to-b from-ochre-300 via-ochre-500 to-forest-700">
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-ink">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
          </span>
          <span className="absolute bottom-2 left-2 right-2 rounded bg-black/50 px-1.5 py-0.5 text-center text-[8px] font-semibold leading-tight text-white">
            Hook 0:00–0:03
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-ochre-300" />
            <span className="font-mono text-[10px] text-white/60">reel · 0:32</span>
          </div>

          <div className="mt-3 space-y-2 rounded-lg border border-white/10 bg-white/[0.05] p-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-[42%] rounded bg-ochre-300/90" />
              <span className="h-4 w-[26%] rounded bg-forest-200/50" />
              <span className="h-4 flex-1 rounded bg-white/10" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-[18%] rounded bg-forest-200/40" />
              <span className="h-4 w-[48%] rounded bg-white/20" />
              <span className="h-4 flex-1 rounded bg-ochre-300/70" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-[60%] rounded bg-white/15" />
              <span className="h-4 flex-1 rounded bg-forest-200/35" />
            </div>
          </div>

          <div className="mt-3 flex h-5 items-end gap-1">
            {[45, 75, 35, 90, 60, 100, 50, 80, 40, 70, 95, 55, 85, 30, 65].map((height, index) => (
              <span
                key={index}
                className="w-1 rounded-full bg-ochre-300/60"
                style={{ height: `${Math.round(height / 4)}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
