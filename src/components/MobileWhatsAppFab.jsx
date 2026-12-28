import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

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
      const quote = document.getElementById('quote');
      const faq = document.getElementById('faq');
      const contact = document.getElementById('contact');

      const contactNear = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.9
        : false;

      setShow(
        y > 520 && !isInView(quote) && !isInView(faq) && !contactNear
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
    <aside aria-label="Quick WhatsApp chat">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${SITE_CONFIG.studioName}`}
        title="Chat on WhatsApp"
        style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        className="fab-in btn-press fixed right-4 z-30 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-forest-950/10 bg-ochre-300 text-forest-950 shadow-frame hover:bg-ochre-200 lg:hidden"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </aside>
  );
}
