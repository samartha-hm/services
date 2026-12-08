/**
 * 4 Core Service Pillars & Full Individual Rate Reference
 * Aligned pricing math and clearly scoped remote-deliverable commitments.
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
      'Responsive business & cafe websites (1–5 custom frontend pages)',
      'WhatsApp inquiry, searchable menu & booking request flows',
      'Website redesigns & mobile speed/accessibility fixes',
      'Custom domain setup + ₹0/mo static SSL hosting (GitHub/Cloudflare/Vercel)',
    ],
    rangeNote: 'Static websites from ₹7,999 – ₹22,999 · Care ₹1,499/mo (custom backends quoted separately)',
    enquiryMessage:
      "Hi! I'd like to enquire about Web Development services. Could you share the best option for my business?",
  },
  {
    id: 'social',
    number: '02',
    title: 'Social Media Management',
    startingPrice: 6999,
    priceSuffix: '/mo',
    summary:
      'Consistent organic posting and Mon–Sat account management for Instagram, Facebook, and LinkedIn (using your brand photos/clips).',
    deliverables: [
      'Monthly content calendar & post planning',
      'Designed graphics, carousels & short reel edits (from your footage)',
      'Caption writing & hashtag strategy',
      'Scheduled stories, comment & DM check-ins (Mon–Sat)',
    ],
    rangeNote: 'Monthly retainers from ₹6,999 – ₹19,999/mo (paid ad spend billed at actuals)',
    enquiryMessage:
      "Hi! I'd like to enquire about Social Media Management plans for my brand.",
  },
  {
    id: 'design',
    number: '03',
    title: 'Graphic Design',
    startingPrice: 499,
    priceSuffix: '',
    summary:
      'Clean visual assets for your brand — from custom logos and carousels to thumbnails, promo posters, and pitch decks.',
    deliverables: [
      'Custom logo + mini color & typography guide (PNG + SVG)',
      'Multi-slide Instagram & LinkedIn carousels',
      'YouTube thumbnails, promo posters & digital/print flyers',
      '10–12 slide business or sales pitch decks (PDF + editable file)',
    ],
    rangeNote: 'Single assets from ₹499 · Packs & Logo kits ₹1,999 – ₹6,499',
    enquiryMessage:
      "Hi! I'm looking for Graphic Design work (logos / posters / carousels / deck). Let's connect.",
  },
  {
    id: 'video',
    number: '04',
    title: 'Video Editing',
    startingPrice: 799,
    priceSuffix: '',
    summary:
      'Turning your raw camera/phone footage into engaging Reels, YouTube videos, and ad creatives with crisp pacing, audio, and captions.',
    deliverables: [
      'Short-form Instagram Reels & YouTube Shorts (up to 60s)',
      'Long-form YouTube editing (cuts, B-roll, motion callouts, audio polish)',
      'Performance ad creatives with 2 opening hook variants',
      'Kinetic captions, sound effects & color correction',
    ],
    rangeNote: 'Single Reels from ₹799 · Monthly packs ₹5,999 – ₹10,499/mo (edited from client footage)',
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
        name: 'Care & Custom Domain Retainer',
        detail: 'Text/price edits, domain DNS & uptime checks (domain excluded)',
        price: '₹1,499/mo',
      },
    ],
  },
  {
    category: 'Social Media Management',
    items: [
      {
        name: 'Organic Starter (IG or FB)',
        detail: '12 posts/mo (8 graphics + 4 short reel edits)',
        price: '₹6,999/mo',
      },
      {
        name: 'Growth Studio (IG + FB)',
        detail: '20 posts/mo (10 graphics + 8 reels + 2 highlights + Mon–Sat check-ins)',
        price: '₹12,999/mo',
      },
      {
        name: 'Brand Authority (IG + FB + LinkedIn)',
        detail: '28+ posts/mo + LinkedIn & bi-weekly strategy syncs',
        price: '₹19,999/mo',
      },
    ],
  },
  {
    category: 'Graphic Design',
    items: [
      { name: 'Single Thumbnail or Poster', detail: 'Est. 24–48h after brief', price: '₹499' },
      { name: 'Single Social Carousel', detail: 'Up to 7 slides (IG / LinkedIn)', price: '₹599' },
      { name: 'Thumbnails / Posters (Pack of 5)', detail: 'Save ₹496 vs single', price: '₹1,999' },
      { name: 'Social Carousels (Pack of 5)', detail: '5 multi-slide carousels · Save ₹496 vs single', price: '₹2,499' },
      { name: 'Custom Logo + Mini Brand Kit', detail: '3 concepts · PNG + SVG + palette/font guide', price: '₹3,999' },
      { name: 'Business / Sales Pitch Deck', detail: '10–12 custom slides (PDF + editable export)', price: '₹6,499' },
    ],
  },
  {
    category: 'Video Editing',
    items: [
      { name: 'Single Reel / YouTube Short', detail: 'Up to 60s · captions, SFX & polish', price: '₹799' },
      { name: 'Performance Ad Creative Cut', detail: '15–30s + 2 opening hook variations', price: '₹1,499' },
      { name: 'Long-Form YouTube Video', detail: 'Up to 15 mins final cut + 1 free thumbnail', price: '₹2,999' },
      { name: 'Monthly Reels Pack (10 Reels)', detail: 'Save ₹1,991 vs single · Consistent pacing & captions', price: '₹5,999' },
      { name: 'Monthly YouTube Pack (4 Videos/mo)', detail: '4 long-form edits + 4 thumbnails · Save ₹1,497/mo', price: '₹10,499/mo' },
    ],
  },
];
