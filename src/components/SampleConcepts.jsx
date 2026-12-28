/**
 * Clearly-labelled sample concepts designed in-house.
 * These are NOT client projects and use fictional names/brands.
 */
export default function SampleConcepts() {
  return (
    <div className="mt-14 border-t border-white/10 pt-10">
      <div className="max-w-2xl">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ochre-300">
          Sample concepts · not client work
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
          A quick taste of the craft.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-paper/70 sm:text-base">
          Three in-house concepts we designed to show the style — every name, colour and word can
          be swapped for yours.
        </p>
      </div>

      <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {/* 1. Event e-invite concept */}
        <li className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-paper text-ink shadow-card">
          <div
            aria-hidden="true"
            className="relative flex h-[236px] items-center justify-center overflow-hidden bg-[#EFE3CB] sm:aspect-[4/5] sm:h-auto"
          >
            <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-ochre-200/80" />
            <span className="absolute -bottom-9 -left-9 h-28 w-28 rounded-full border border-forest-700/15" />
            <span className="absolute left-6 top-6 h-2 w-2 rounded-full bg-forest-700/25" />
            <span className="absolute bottom-7 right-8 h-1.5 w-1.5 rounded-full bg-forest-700/25" />

            <div className="relative w-[172px] max-w-[62%] -rotate-2 rounded-2xl bg-[#FBF7EE] p-2.5 shadow-frame">
              <div className="rounded-b-xl rounded-t-full border border-forest-700/25 px-3 pb-4 pt-9 text-center">
                <p className="font-mono text-[7px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                  Together with families
                </p>
                <p className="mt-2 font-display text-[1.08rem] font-bold leading-[1.05] tracking-tight text-forest-800">
                  Aanya
                  <span className="mx-auto my-0.5 block font-mono text-[8px] font-medium tracking-[0.2em] text-ochre-600">
                    &amp;
                  </span>
                  Vihaan
                </p>
                <span className="mx-auto mt-2.5 block h-px w-8 bg-ochre-400/70" />
                <p className="mt-2 font-mono text-[7px] font-medium uppercase tracking-[0.16em] text-muted">
                  14 · 02 · 2027
                  <br />
                  Bengaluru
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-hairline px-4 py-3.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
              Sample concept · E-invite
            </p>
            <p className="mt-1 font-display text-base font-bold tracking-tight text-ink">
              Aanya &amp; Vihaan wedding invite
            </p>
          </div>
        </li>

        {/* 2. Reel cover concept */}
        <li className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-paper text-ink shadow-card">
          <div
            aria-hidden="true"
            className="relative flex h-[236px] items-center justify-center overflow-hidden bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 sm:aspect-[4/5] sm:h-auto"
          >
            <span className="absolute -left-10 top-8 h-28 w-28 rounded-full bg-ochre-300/15 blur-2xl" />
            <span className="absolute -bottom-12 -right-8 h-36 w-36 rounded-full border border-ochre-300/20" />

            <div className="relative flex aspect-[9/16] h-[84%] flex-col justify-between overflow-hidden rounded-[1.1rem] border border-white/15 bg-gradient-to-b from-[#1F5C3D] via-forest-700 to-forest-950 p-2.5 text-left shadow-frame">
              <div className="flex items-center justify-between font-mono text-[7px] font-semibold uppercase tracking-[0.14em] text-paper/70">
                <span>Reel · 0:12</span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-ochre-300" />
                  Save
                </span>
              </div>

              <div>
                <p className="font-mono text-[7px] font-semibold uppercase tracking-[0.16em] text-ochre-300">
                  3 quick fixes
                </p>
                <p className="mt-1 font-display text-[15px] font-bold leading-[1.02] tracking-[-0.02em] text-paper">
                  Your café site
                  <br />
                  should do
                  <br />
                  <span className="text-ochre-300">these 3 things.</span>
                </p>
              </div>

              <div>
                <div className="flex items-end justify-between gap-2">
                  <div className="flex h-4 items-end gap-[2px]">
                    {[45, 80, 55, 100, 65, 35, 90, 60, 40, 75].map((height, index) => (
                      <span
                        key={index}
                        style={{ height: `${height}%` }}
                        className="w-[2px] rounded-full bg-paper/55"
                      />
                    ))}
                  </div>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ochre-300 text-forest-950">
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3 fill-current">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
                <span className="mt-2 block h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                  <span className="block h-full w-2/5 rounded-full bg-ochre-300" />
                </span>
              </div>
            </div>
          </div>
          <div className="border-t border-hairline px-4 py-3.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
              Sample concept · Reel cover
            </p>
            <p className="mt-1 font-display text-base font-bold tracking-tight text-ink">
              Café site promo — 9:16 cover
            </p>
          </div>
        </li>

        {/* 3. Brand poster concept */}
        <li className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-paper text-ink shadow-card">
          <div
            aria-hidden="true"
            className="relative flex h-[236px] items-center justify-center overflow-hidden bg-[#E7C98D] sm:aspect-[4/5] sm:h-auto"
          >
            <span className="absolute -left-8 top-10 h-24 w-24 rounded-full border-[10px] border-white/25" />
            <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-forest-800/15" />
            <span className="absolute bottom-6 left-7 font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-forest-800">
              K · 01
            </span>

            <div className="relative w-[158px] max-w-[56%] rotate-2 rounded-md bg-forest-900 p-3.5 pb-3 text-paper shadow-frame">
              <div className="flex items-start justify-between gap-2">
                <p className="font-mono text-[7px] font-semibold uppercase tracking-[0.18em] text-ochre-300">
                  Kettle &amp; Co.
                </p>
                <span className="font-mono text-[7px] text-paper/50">2026</span>
              </div>
              <p className="mt-2.5 font-display text-[1.5rem] font-bold leading-[0.95] tracking-[-0.03em]">
                Good
                <br />
                mornings,
                <br />
                <span className="text-ochre-300">slow.</span>
              </p>
              <span className="mt-3 block h-px w-full bg-white/15" />
              <div className="mt-2.5 flex items-center justify-between">
                <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-paper/60">
                  Fresh bakes · small batch
                </p>
                <span className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-ochre-300" />
                  <span className="h-2 w-2 rounded-full bg-[#FBF7EE]" />
                  <span className="h-2 w-2 rounded-full bg-forest-300" />
                </span>
              </div>
            </div>
          </div>
          <div className="border-t border-hairline px-4 py-3.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
              Sample concept · Brand poster
            </p>
            <p className="mt-1 font-display text-base font-bold tracking-tight text-ink">
              Kettle &amp; Co. launch poster
            </p>
          </div>
        </li>
      </ul>

      <p className="mt-4 text-xs leading-relaxed text-paper/60">
        Fictional names &amp; brands — designed in-house only to show the style. For work tailored to
        your industry or occasion, ask for samples on WhatsApp.
      </p>
    </div>
  );
}
