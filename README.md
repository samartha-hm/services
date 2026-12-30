# Sarga — Services Showcase & Quote Website

**Every digital chapter, under one roof.** A responsive React + Vite + Tailwind CSS studio website for a remote digital studio in India working with clients worldwide — showcasing Web Development, Social Media Management, Graphic Design, and Video Editing, plus an **Occasions & Events** section for invites, videos and event pages for every occasion — with transparent INR pricing, a light quote estimator, the live **Pradya Cafe House** case study, and direct WhatsApp (`+91 80733 39032`), phone, and email contact.

> **Brand meaning:** *Sarga* (सर्ग / ಸರ್ಗ) means **creation**, and also a **chapter or canto** of a poem, and **nature** — see `reference-data/BRAND_NOTES.md` for the full brand data and source notes.

## Quick Customization Guide

All brand copy, contact details, prices, and portfolio entries live under `src/data/`:

1. **Studio Name, Contacts & Socials (`src/data/siteConfig.js`)**
   - Update `studioName`, `brandPrimary`, `brandSecondary`, `shortMark`, `tagline`, `whatsappDisplay` / `whatsappNumberRaw`, `email`, and optional `socialLinks`.
2. **Core Services & Full Rate List (`src/data/services.js`)**
   - Edit `CORE_SERVICES` (the 4 overview cards) and `FULL_RATE_GROUPS` (the expandable individual rate list).
3. **Bundles (`src/data/bundles.js`)**
   - Update `BUNDLES` (`Business Kickstart`, `Monthly Growth Partner`, `Full Brand Scale`).
4. **Quote Estimator Options (`src/data/quoteOptions.js`)**
   - Edit `QUOTE_GROUPS` and `QUOTE_ADDONS`; keep prices aligned with `services.js` and `bundles.js`.
5. **Occasions & Events (`src/data/occasions.js`)**
   - Edit `OCCASION_SERVICES` (digital e-invites, event & celebration reels, wedding & multi-function cards, save-the-date videos, business & corporate event invites, caricature & illustrated invites, animated video invitations, event websites & RSVP pages) and `OCCASION_EXTRAS`; these custom-quoted starting points power the Occasions section.
6. **Work & Client Reviews (`src/data/portfolio.js`, `src/data/reviews.js`)**
   - Append new real projects to `PORTFOLIO_ITEMS` and real client quotes to `VERIFIED_REVIEWS`. Never invent clients, metrics, logos, or reviews.
   - `src/components/SampleConcepts.jsx` arranges the six clearly-labelled in-house sample concepts (fictional names/brands), with the code-rendered artwork in `src/components/samples/` — keep them marked as sample concepts, never as client work.
7. **FAQ (`src/data/faqs.js`)**
   - Edit `FAQS`; keep answers in sync with the `FAQPage` JSON-LD in `index.html` and the FAQ summary in `public/llms.txt`.

Static assets live in `public/`: `_headers` (Cloudflare Pages cache + security headers), `.nojekyll` (GitHub Pages), `favicon.svg`, `apple-touch-icon.png`, `og-image.png` (1200×630), `llms.txt`, `robots.txt`, `sitemap.xml`, and self-hosted fonts in `public/fonts/` (Bricolage Grotesque, Onest, JetBrains Mono — latin + latin-ext for the ₹ sign).

## Local Development & Verification

```bash
npm install
npm run dev
npm run build
npm run preview
```

Preview runs at `http://localhost:5173`. Verify both Desktop (`1440x900`) and Mobile (`375x812`) layouts before deploying.

## Deployment (Cloudflare Pages & GitHub Pages)

- **Primary (Cloudflare Pages):** Project `sargastudio` live at `https://sargastudio.pages.dev/` (canonical/OG/sitemap URLs point here). Connected directly to `samartha-hm/services` (`main`, `npm run build` → `dist`, `NODE_VERSION=22`) so pushes to `main` auto-deploy production and other branches generate preview URLs. Static response headers for caching and security are configured in `public/_headers`.
- **Mirror (GitHub Pages):** The repository includes `public/.nojekyll`, `vite.config.js` (`base: './'`), and `.github/workflows/deploy.yml`. With **Settings → Pages → Source** set to **GitHub Actions** on `https://github.com/samartha-hm/services`, pushes to `main` deploy automatically to `https://samartha-hm.github.io/services/`.
