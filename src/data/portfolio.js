/**
 * Portfolio Projects Registry
 *
 * HOW TO ADD MORE WORK LATER:
 * 1. Put your image file in `src/assets/images/` and import it below.
 * 2. Append a new entry to `PORTFOLIO_ITEMS` (copy the commented example).
 *
 * Example for a Video Editing / Graphic Design / Social Media entry:
 * {
 *   id: 'sample-reel-edit',
 *   title: 'Project or Client Name',
 *   clientType: 'Video Editing · Instagram Reel',
 *   summary: 'Short 1–2 sentence overview of what you created and the goal.',
 *   tags: ['Kinetic Captions', 'SFX & Pacing', 'Vertical 9:16'],
 *   liveUrl: 'https://www.instagram.com/reel/...',
 *   ctaLabel: 'Watch Sample',
 *   image: myThumbnailImport,
 *   imageAlt: 'Brief description of the preview image',
 * },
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
    ctaLabel: 'Visit Live Website',
    image: pradyaCafeImage,
    imageAlt: 'Warm cafe counter scene with handcrafted ceramic cup and smartphone preview',
  },
];
