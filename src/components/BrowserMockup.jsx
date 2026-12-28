export default function BrowserMockup({
  project,
  tone = 'light',
  imageClassName = 'aspect-[16/9]',
  priority = false,
}) {
  const isDark = tone === 'dark';
  const displayUrl = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isDark ? 'border-white/15 bg-[#0E2B1D]' : 'border-black/10 bg-white'
      }`}
    >
      <div
        className={`flex items-center gap-2 border-b px-3.5 py-2.5 ${
          isDark ? 'border-white/10 bg-white/[0.06]' : 'border-hairline bg-[#F2EFE8]'
        }`}
      >
        <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className={`h-2.5 w-2.5 rounded-full ${isDark ? 'bg-white/25' : 'bg-[#D8D2C7]'}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${isDark ? 'bg-white/25' : 'bg-[#D8D2C7]'}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${isDark ? 'bg-white/25' : 'bg-[#D8D2C7]'}`} />
        </span>

        <span
          className={`ml-1 flex min-w-0 flex-1 items-center truncate rounded-md px-2.5 py-1 font-mono text-[11px] leading-relaxed ${
            isDark
              ? 'bg-black/25 text-paper/70'
              : 'bg-white text-muted ring-1 ring-black/5'
          }`}
        >
          {displayUrl}
        </span>

        <span
          className={`hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${
            isDark
              ? 'bg-ochre-300/15 text-ochre-300'
              : 'bg-forest-50 text-forest-700'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-forest-600" aria-hidden="true" />
          Live
        </span>
      </div>

      <img
        src={project.desktopImage}
        srcSet={
          project.desktopImageSmall
            ? `${project.desktopImageSmall} 720w, ${project.desktopImage} 1440w`
            : undefined
        }
        sizes="(min-width: 1024px) 780px, calc(100vw - 40px)"
        alt={project.desktopAlt}
        width={1440}
        height={960}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`block w-full object-cover object-top ${imageClassName}`}
      />
    </div>
  );
}
