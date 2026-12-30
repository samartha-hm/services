import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

/**
 * Mobile quick-action bar: a persistent "Get a free quote" shortcut plus a
 * one-tap WhatsApp chat button. Hidden on desktop, while the story chapters,
 * quote estimator, FAQ and contact section are on screen (those carry their
 * own CTAs), and on the first screen so it never competes with the hero CTA.
 */
export default function MobileWhatsAppFab() {
  const [show, setShow] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I was browsing your website and have a question about a project: `
  );

  useEffect(() => {
    let frame = 0;

    const isInView = (element) => {
      if (!element) return false;
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    const update = () => {
      frame = 0;

      if (window.innerWidth >= 1024) {
        setShow(false);
        return;
      }

      const y = window.scrollY;
      const story = document.getElementById('story');
      const quote = document.getElementById('quote');
      const faq = document.getElementById('faq');
      const contact = document.getElementById('contact');

      const contactNear = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.9
        : false;

      // The Chapters story carries its own chapter CTAs, and the quote/FAQ/
      // contact sections are already conversion surfaces — keep the bar out
      // of their way.
      setShow(
        y > 520 &&
          !isInView(story) &&
          !isInView(quote) &&
          !isInView(faq) &&
          !contactNear
      );
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!show) return null;

  return (
    <aside
      aria-label="Quick actions"
      style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      className="fab-in fixed inset-x-4 z-30 lg:hidden"
    >
      <div className="flex items-center gap-2">
        <a
          href="#quote"
          className="btn-press inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-forest-700 px-5 text-sm font-semibold text-white shadow-frame hover:bg-forest-800"
        >
          <span>Get a free quote</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with ${SITE_CONFIG.studioName} — ${SITE_CONFIG.whatsappDisplay}`}
          title="Chat on WhatsApp"
          className="btn-press inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-forest-950/10 bg-ochre-300 text-forest-950 shadow-frame hover:bg-ochre-200"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
