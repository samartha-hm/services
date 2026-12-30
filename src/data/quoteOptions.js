/**
 * Light Quote Estimator options.
 * Every price mirrors the rate card in `services.js` and `bundles.js`.
 * `period`: 'one-time' | 'monthly' | 'none'
 */
export const QUOTE_GROUPS = [
  {
    id: 'web',
    legend: 'Website',
    hint: 'Pick one website option — or skip it for now.',
    options: [
      {
        id: 'web-none',
        name: 'Not right now',
        detail: 'Skip the website for this estimate',
        price: 0,
        period: 'none',
      },
      {
        id: 'web-launch',
        name: 'Launch Hub (1-page)',
        detail: 'Est. 3–4 days · Maps, timings & WhatsApp flow',
        price: 7999,
        period: 'one-time',
      },
      {
        id: 'web-redesign',
        name: 'Website Redesign & Speed Rescue',
        detail: 'Est. 3–5 days · Modern look + speed polish',
        price: 9999,
        period: 'one-time',
      },
      {
        id: 'web-order',
        name: 'WhatsApp Order / Booking Site',
        detail: 'Est. 5–7 days · Catalog, options & order tray',
        price: 14999,
        period: 'one-time',
        badge: 'Like Pradya Cafe',
      },
      {
        id: 'web-multipage',
        name: 'Multi-Page Authority Site (5 pages)',
        detail: 'Est. 7–10 days · SEO metadata & search-ready pages',
        price: 22999,
        period: 'one-time',
      },
    ],
  },
  {
    id: 'social',
    legend: 'Social media',
    hint: 'Organic management on Instagram, Facebook or LinkedIn.',
    options: [
      {
        id: 'social-none',
        name: 'Not right now',
        detail: 'Skip social media for this estimate',
        price: 0,
        period: 'none',
      },
      {
        id: 'social-starter',
        name: 'Organic Starter',
        detail: 'IG or FB · 10 posts/mo (7 graphics + 3 reels)',
        price: 7999,
        period: 'monthly',
      },
      {
        id: 'social-growth',
        name: 'Growth Studio',
        detail: 'IG + FB · 16 posts/mo incl. 6 reels',
        price: 14499,
        period: 'monthly',
        badge: 'Best seller',
      },
      {
        id: 'social-authority',
        name: 'Brand Authority',
        detail: 'IG + FB + LinkedIn · 24 posts/mo incl. 8 reels',
        price: 21999,
        period: 'monthly',
      },
    ],
  },
  {
    id: 'design',
    legend: 'Graphic design',
    hint: 'Pick the design deliverable you need first; add more later.',
    options: [
      {
        id: 'design-none',
        name: 'Not right now',
        detail: 'Skip graphic design for this estimate',
        price: 0,
        period: 'none',
      },
      {
        id: 'design-logo',
        name: 'Logo + Mini Brand Kit',
        detail: '2 concepts · PNG + SVG + colour & font guide',
        price: 4999,
        period: 'one-time',
      },
      {
        id: 'design-poster-pack',
        name: 'Thumbnails / Posters (Pack of 5)',
        detail: 'Save ₹496 vs single rate',
        price: 2499,
        period: 'one-time',
      },
      {
        id: 'design-carousel-pack',
        name: 'Social Carousels (Pack of 5)',
        detail: 'Up to 6 slides each · Save ₹696 vs single rate',
        price: 3799,
        period: 'one-time',
      },
      {
        id: 'design-deck',
        name: 'Business / Sales Pitch Deck',
        detail: '10–12 custom slides · PDF + editable',
        price: 6999,
        period: 'one-time',
      },
    ],
  },
  {
    id: 'video',
    legend: 'Video editing',
    hint: 'Edited from your raw clips.',
    options: [
      {
        id: 'video-none',
        name: 'Not right now',
        detail: 'Skip video editing for this estimate',
        price: 0,
        period: 'none',
      },
      {
        id: 'video-reel',
        name: 'Single Reel / YouTube Short',
        detail: 'Up to 60s · Captions, SFX & colour polish',
        price: 899,
        period: 'one-time',
      },
      {
        id: 'video-ad',
        name: 'Performance Ad Creative Cut',
        detail: '15–30s + 2 alternate opening hooks',
        price: 1799,
        period: 'one-time',
      },
      {
        id: 'video-reels-pack',
        name: 'Monthly Reels Pack (10 Reels)',
        detail: 'Consistent pacing & captions · Save ₹1,491',
        price: 7499,
        period: 'monthly',
      },
      {
        id: 'video-yt-pack',
        name: 'Monthly YouTube Pack (4 videos/mo)',
        detail: '4 edits + 4 free thumbnails',
        price: 10999,
        period: 'monthly',
      },
    ],
  },
];

export const QUOTE_ADDONS = [
  {
    id: 'care',
    name: 'Website Care & Domain Retainer',
    detail: 'Text/price edits, custom domain DNS & monthly checks',
    price: 1499,
    period: 'monthly',
  },
];
