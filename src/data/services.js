/**
 * 4 Core Service Pillars & Full Individual Rate Reference
 * Balanced for strong client value-for-money and healthy studio profit margins.
 */

export const CORE_SERVICES = [
  {
    id: 'web',
    number: '01',
    title: 'Web Development',
    startingPrice: 7999,
    priceSuffix: '',
    summary:
      'Responsive, fast business websites, WhatsApp ordering/inquiry pages, portfolios, and redesigns built so visitors actually reach out.',
    deliverables: [
      'Responsive business & cafe websites (1–5 custom pages)',
      'WhatsApp inquiry, searchable menu & booking request flows',
      'Website redesigns & mobile speed/accessibility fixes',
      'Custom domain setup + ₹0/mo static SSL hosting (GitHub/Cloudflare/Vercel)',
    ],
    rangeNote: 'Static websites ₹7,999 – ₹22,999 · Care ₹1,499/mo (custom backends quoted separately)',
    enquiryMessage:
      "Hi! I'd like to enquire about Web Development services. Could you share the best option for my business?",
  },
  {
    id: 'social',
    number: '02',
    title: 'Social Media Management',
    startingPrice: 7999,
    priceSuffix: '/mo',
    summary:
      'Consistent organic posting and Mon–Sat account management for Instagram, Facebook, and LinkedIn using your brand photos & clips.',
    deliverables: [
      'Monthly content calendar & post planning',
      'Designed graphics, carousels & short reel edits (from your clips)',
      'Caption writing & hashtag strategy',
      'Scheduled stories, comment & DM check-ins (Mon–Sat)',
    ],
    rangeNote: 'Monthly retainers from ₹7,999 – ₹21,999/mo (paid ad spend billed at actuals)',
    enquiryMessage:
      "Hi! I'd like to enquire about Social Media Management plans for my brand.",
  },
  {
    id: 'design',
    number: '03',
    title: 'Graphic Design',
    startingPrice: 599,
    priceSuffix: '',
    summary:
      'Clean visual assets for your brand — from custom logos and carousels to thumbnails, promo posters, and pitch decks.',
    deliverables: [
      'Custom logo + mini color & font kit (2 focused concepts, PNG + SVG)',
      'Multi-slide Instagram & LinkedIn carousels',
      'YouTube thumbnails, promo posters & flyers',
      '10–12 slide business or sales pitch decks (PDF + editable file)',
    ],
    rangeNote: 'Single assets from ₹599 · Multi-packs & Logo kits ₹2,499 – ₹6,999',
    enquiryMessage:
      "Hi! I'm looking for Graphic Design work (logos / posters / carousels / deck). Let's connect.",
  },
  {
    id: 'video',
    number: '04',
    title: 'Video Editing',
    startingPrice: 899,
    priceSuffix: '',
    summary:
      'Turning your raw phone or camera footage into engaging Reels, YouTube videos, and ad creatives with tight pacing, audio polish, and captions.',
    deliverables: [
      'Short-form Instagram Reels & YouTube Shorts (up to 60s)',
      'Long-form YouTube editing (cuts, B-roll, motion callouts + free thumbnail)',
      'Performance ad creatives with 2 opening hook variants',
      'Kinetic captions, sound effects & color correction',
    ],
    rangeNote: 'Single Reels from ₹899 · Monthly packs ₹7,499 – ₹10,999/mo (edited from your clips)',
    enquiryMessage:
      "Hi! I'd like to enquire about Video Editing for Reels / YouTube / Ads.",
  },
];

export const FULL_RATE_GROUPS = [
  {
    category: 'Web Development',
    items: [
      {
        name: 'Launch Hub Website (1-Page)',
        detail: 'Est. 3–4 days after brief · Maps, timings, WhatsApp form',
        price: '₹7,999',
      },
      {
        name: 'Website Redesign & Speed Rescue',
        detail: 'Est. 3–5 days · Mobile layout, speed & visual overhaul',
        price: '₹9,999',
      },
      {
        name: 'WhatsApp Order / Booking Site',
        detail: 'Est. 5–7 days · Searchable catalog + itemized WhatsApp tray',
        price: '₹14,999',
      },
      {
        name: 'Multi-Page Authority Site (5 Pages)',
        detail: 'Est. 7–10 days · Technical SEO tags & analytics setup',
        price: '₹22,999',
      },
      {
        name: 'Website Care & Custom Domain Retainer',
        detail: 'Text/price edits, domain DNS & monthly checks (domain excluded)',
        price: '₹1,499/mo',
      },
    ],
  },
  {
    category: 'Social Media Management',
    items: [
      {
        name: 'Organic Starter (IG or FB)',
        detail: '10 posts/mo (7 graphics + 3 short reel edits · Mon–Sat)',
        price: '₹7,999/mo',
      },
      {
        name: 'Growth Studio (IG + FB)',
        detail: '16 posts/mo (10 graphics/carousels + 6 reels · stories & DM check-ins)',
        price: '₹14,499/mo',
      },
      {
        name: 'Brand Authority (IG + FB + LinkedIn)',
        detail: '24 posts/mo incl. 8 reels, LinkedIn posts & bi-weekly calls',
        price: '₹21,999/mo',
      },
    ],
  },
  {
    category: 'Graphic Design',
    items: [
      { name: 'Single Thumbnail or Poster', detail: 'Est. 24–48h after brief · 1 revision', price: '₹599' },
      { name: 'Single Social Carousel', detail: 'Up to 6 slides (IG / LinkedIn) · 1 revision', price: '₹899' },
      { name: 'Thumbnails / Posters (Pack of 5)', detail: 'Save ₹496 vs single rate', price: '₹2,499' },
      { name: 'Social Carousels (Pack of 5)', detail: 'Save ₹696 vs single rate', price: '₹3,799' },
      { name: 'Custom Logo + Mini Brand Kit', detail: '2 focused concepts · PNG + SVG + style guide', price: '₹4,999' },
      { name: 'Business / Sales Pitch Deck', detail: '10–12 custom slides (PDF + editable export)', price: '₹6,999' },
    ],
  },
  {
    category: 'Video Editing',
    items: [
      { name: 'Single Reel / YouTube Short', detail: 'Up to 60s · captions, SFX & polish', price: '₹899' },
      { name: 'Performance Ad Creative Cut', detail: '15–30s + 2 alternate opening hooks', price: '₹1,799' },
      { name: 'Long-Form YouTube Video', detail: 'Up to 15 mins final cut + 1 free thumbnail (₹599 value)', price: '₹2,999' },
      { name: 'Monthly Reels Pack (10 Reels)', detail: 'Save ₹1,491 vs single · Consistent pacing', price: '₹7,499' },
      { name: 'Monthly YouTube Pack (4 Videos/mo)', detail: '4 edits + 4 free thumbnails · Save ₹997 on video rate', price: '₹10,999/mo' },
    ],
  },
];
