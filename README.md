# Digital Studio — Services Showcase & Contact Website

Clean, responsive React + Vite + Tailwind CSS agency showcase highlighting Web Development, Social Media Management, Graphic Design, and Video Editing, paired with transparent starting prices, the live **Pradya Cafe House** website, and direct WhatsApp, phone, and email contact.

## Quick Customization Guide

All brand copy, contact details, prices, and portfolio entries live under `src/data/`:

1. **Studio Name, Contacts & Socials (`src/data/siteConfig.js`)**
   - Update `studioName`, `shortMark`, phone numbers, `email`, and `socialLinks` (Instagram, YouTube, LinkedIn, GitHub).
2. **Core Services & Full Rate List (`src/data/services.js`)**
   - Edit `CORE_SERVICES` (the 4 overview cards) and `FULL_RATE_GROUPS` (the expandable individual rate list).
3. **Bundles (`src/data/bundles.js`)**
   - Update `BUNDLES` (`Business Kickstart`, `Monthly Growth Partner`, `Full Brand Scale`).
4. **Work & Client Reviews (`src/data/portfolio.js`, `src/data/reviews.js`)**
   - Append new real projects to `PORTFOLIO_ITEMS` and real client quotes to `VERIFIED_REVIEWS`.

## Local Development & Verification

```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages Deployment

The repository includes `public/.nojekyll`, `vite.config.js` (`base: './'`), and `.github/workflows/deploy.yml`. Once pushed to `main` on `https://github.com/samartha-hm/services.git`, enable **Settings -> Pages -> Source: GitHub Actions** to publish automatically.
