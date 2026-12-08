---
name: agency-site-architecture
description: Use this skill when designing, scaffolding, or updating the digital services showcase website (Web Development, Social Media, Graphic Design, Video Editing), pricing calculators, portfolio proofs, and WhatsApp order flows.
---

# Digital Services Showcase Architecture

## Core Conversion Goals
1. **Immediate Trust & Positioning**: Replace amateur flyer impressions with a top-1% studio experience showcasing real craft.
2. **Real Live Proof**: Spotlight the **Pradya Cafe House** live project (`https://simply1git.github.io/pradya-cafe-house/`) as an interactive case study (live IST hours, WhatsApp Order Slip, bespoke visuals, mobile-first performance).
3. **Self-Serve Quote & Order Builder**: Allow prospective clients to select a Growth Bundle or combine individual Web, Social, Graphic Design, and Video Editing deliverables into an itemized Order Slip (showing One-Time Build, Monthly Retainer, and 50% Advance Due) and dispatch straight to WhatsApp (`+91 82965 07938`).

## Recommended Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS + Lucide React
- **Visual Assets**: Custom bespoke editorial visuals generated via `image-generator` stored in `src/assets/images/` with graceful fallbacks
- **Hosting Pipeline**: Clean `index.html` (`/src/main.jsx`), `public/.nojekyll`, `vite.config.js` (`base: './'`), and `.github/workflows/deploy.yml` (`gh-pages` / GitHub Actions)

## Verification Mandate
Before finishing any build:
1. Run `npm run build` and verify zero errors.
2. Start `npm run preview -- --port 5173 --host` and run a Chrome `browser` subagent audit on Desktop (`1440x900`) and Mobile (`375x812`).
