/**
 * Portfolio Projects Registry
 *
 * HOW TO ADD MORE WORK LATER:
 * 1. Put your real images in `src/assets/images/` and import them below.
 * 2. Append a new entry to `PORTFOLIO_ITEMS`.
 * 3. Never invent clients, results, or reviews — only real delivered work.
 */
import pradyaDesktop from '../assets/images/pradya-desktop.jpg';
import pradyaDesktopSmall from '../assets/images/pradya-desktop-720.jpg';
import pradyaMobile from '../assets/images/pradya-mobile.jpg';
import pradyaMobileSmall from '../assets/images/pradya-mobile-480.jpg';

export const PORTFOLIO_ITEMS = [
  {
    id: 'pradya-cafe-house',
    title: 'Pradya Cafe House',
    clientType: 'Cafe · Yelahanka New Town, Bengaluru',
    summary:
      'Pradya Cafe House needed more than a digital menu. We designed and launched a mobile-first website where customers can browse the menu, check live open timings, pick their preferences, and send an itemised order or table enquiry straight to WhatsApp.',
    tags: [
      'Responsive Web Design',
      'Searchable Menu & Filters',
      'WhatsApp Order Tray',
      'Live Open/Closed Timings',
      'Google Maps',
    ],
    highlights: [
      'Searchable menu with category filters',
      'Live IST open/closed status and timings',
      'Item preferences with a WhatsApp order tray',
      'Table enquiry form and embedded Google Maps',
    ],
    steps: [
      {
        title: 'Browse & filter',
        detail: 'Search the menu or jump straight to a category.',
      },
      {
        title: 'Pick preferences & build a tray',
        detail: 'Choose item options and quantities, then review the order.',
      },
      {
        title: 'Send on WhatsApp',
        detail: 'One tap sends the itemised order or table enquiry to the cafe.',
      },
    ],
    liveUrl: 'https://simply1git.github.io/pradya-cafe-house/',
    ctaLabel: 'Open live website',
    desktopImage: pradyaDesktop,
    desktopImageSmall: pradyaDesktopSmall,
    mobileImage: pradyaMobile,
    mobileImageSmall: pradyaMobileSmall,
    desktopAlt:
      'Pradya Cafe House homepage with a warm dark cafe design, menu links, live open timings and a WhatsApp order button',
    mobileAlt:
      'Pradya Cafe House mobile homepage showing the cafe name, order tray, live timings and WhatsApp buttons',
  },
];
