import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { VERIFIED_REVIEWS } from '../data/reviews';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

export default function WorkSection() {
  const sampleRequestHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    'Hi! Could you share a few recent Video Editing, Graphic Design, or Social Media samples relevant to my business?'
  );

  return (
    <section id="work" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Selected Work</h2>
          <p className="mt-2.5 text-base text-muted">
            Real work shipped for businesses — inspect the live website directly in your browser.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {PORTFOLIO_ITEMS.map((project) => (
            <article
              key={project.id}
              className="grid grid-cols-1 gap-8 rounded-xl border border-hairline bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="min-w-0 lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-hairline bg-stoneband">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                  {project.clientType}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {project.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-hairline bg-[#F8F7F3] px-3 py-1 text-xs font-medium text-ink"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-forest-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                    >
                      <span>{project.ctaLabel || 'Visit Live Website'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href="#contact"
                    className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center rounded-lg border border-[#C9C4B8] bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-stoneband"
                  >
                    Build Something Similar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">
          Want to see video edits, thumbnail comparisons, or recent design samples?{' '}
          <a
            href={sampleRequestHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest-700 underline underline-offset-4 hover:text-forest-800"
          >
            Ask on WhatsApp
          </a>{' '}
          and we&apos;ll share links relevant to your industry.
        </p>

        {VERIFIED_REVIEWS.length > 0 && (
          <div className="mt-12 border-t border-hairline pt-10">
            <h3 className="text-lg font-bold tracking-tight text-ink">Client Feedback</h3>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              {VERIFIED_REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="rounded-xl border border-hairline bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-ink">&ldquo;{review.quote}&rdquo;</p>
                  <footer className="mt-4 text-xs text-muted">
                    <span className="font-semibold text-ink">{review.author}</span> · {review.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
