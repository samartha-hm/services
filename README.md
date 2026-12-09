# Digital Studio — Services Showcase & Contact Website

Clean, responsive React + Vite + Tailwind CSS agency showcase highlighting Web Development, Social Media Management, Graphic Design, and Video Editing, paired with profit-balanced INR pricing, the live **Pradya Cafe House** website, and direct WhatsApp, phone (`+91 80733 39032`), and email contact.

## Quick Customization Guide

All brand copy, contact details, prices, and portfolio entries live under `src/data/`:

1. **Studio Name, Contacts & Socials (`src/data/siteConfig.js`)**
   - Update `studioName`, `shortMark`, `whatsappDisplay` / `whatsappNumberRaw`, `email`, and optional `socialLinks`.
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

The repository includes `public/.nojekyll`, `vite.config.js` (`base: './'`), and `.github/workflows/deploy.yml`. Ensure **Settings → Pages → Source** is set to **GitHub Actions** on `https://github.com/samartha-hm/services` so pushes to `main` deploy automatically.
