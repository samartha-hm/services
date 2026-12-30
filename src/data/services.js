/**
 * 4 Core Service Pillars & Full Individual Rate Reference
 * Balanced for strong client value-for-money and healthy studio profit margins.
 */

export const CORE_SERVICES = [
  {
    id: 'web',
    title: 'Web Development',
    startingPrice: 7999,
    priceSuffix: '',
    quoteCategory: 'web',
    quotePreset: 'web-order',
    summary:
      'Fast, mobile-first business websites built to turn visitors into WhatsApp enquiries or orders — not just a digital brochure.',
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
    title: 'Social Media Management',
    startingPrice: 7999,
    priceSuffix: '/mo',
    quoteCategory: 'social',
    quotePreset: 'social-growth',
    summary:
      'Consistent posting and Mon–Sat account management that keeps your brand visible — planned, designed, and published every month.',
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
    title: 'Graphic Design',
    startingPrice: 599,
    priceSuffix: '',
    quoteCategory: 'design',
    quotePreset: 'design-logo',
    summary:
      'Logos, carousels, posters, thumbnails, and pitch decks that make your brand look sharp everywhere it shows up.',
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
    title: 'Video Editing',
    startingPrice: 899,
    priceSuffix: '',
    quoteCategory: 'video',
    quotePreset: 'video-reel',
    summary:
      'Reels, YouTube edits, and ad cuts made from your footage — sharp pacing, clean audio, and captions people actually read.',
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
        detail: 'Est. 7–10 days · Technical SEO tags & search-ready pages',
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
      { name: 'Monthly Reels Pack (10 Reels)', detail: 'Save ₹1,491 vs single · Consistent pacing', price: '₹7,499/mo' },
      { name: 'Monthly YouTube Pack (4 Videos/mo)', detail: '4 edits + 4 free thumbnails · Save ₹997 on video rate', price: '₹10,999/mo' },
    ],
  },
];
