/**
 * Portfolio Projects Registry
 *
 * HOW TO ADD MORE WORK LATER:
 * Add a new object to `PORTFOLIO_ITEMS` below with title, clientType, summary,
 * tags, liveUrl (if public), and image.
 */
import pradyaCafeImage from '../assets/images/case-pradya-cafe.jpg';

export const PORTFOLIO_ITEMS = [
  {
    id: 'pradya-cafe-house',
    title: 'Pradya Cafe House',
    clientType: 'Yelahanka New Town, Bengaluru · Live Website',
    summary:
      'Designed and launched a mobile-first cafe ordering website featuring searchable category filtering, live IST open/closed timings, item preference selection, a WhatsApp order tray, table inquiry form, and embedded Google Maps.',
    tags: [
      'Responsive Web Design',
      'Search & Menu Filtering',
      'WhatsApp Order Tray',
      'Google Maps & Live Timings',
    ],
    liveUrl: 'https://simply1git.github.io/pradya-cafe-house/',
    image: pradyaCafeImage,
    imageAlt: 'Warm cafe counter scene with handcrafted ceramic cup and smartphone preview',
  },
];
