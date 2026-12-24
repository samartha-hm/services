# Project Guidelines: Sutra Digital Services Studio Showcase

This workspace hosts the **Sutra Digital Showcase, Quote & Client Order Website** covering four core services:
1. **Web Development**
2. **Social Media Management**
3. **Graphic Design**
4. **Video Editing**

---

## 1. Core Engineering Standards

1. **Read Reference Data First**: Before planning or editing code, read `reference-data/PROJECT_BRIEF.md` and `reference-data/PRICING_AND_SALES_KIT.md`.
2. **Verify Before Declaring Done**: Never declare a build ready until `npm run build` passes AND the `browser` subagent inspects the live `vite preview` server across both **Desktop (`1440x900`)** and **Mobile (`375x812`)** viewports.
3. **Zero Browser Popups**: Never use `window.alert()`, `confirm()`, or `prompt()`. Use inline form validation and non-blocking toast notifications.
4. **Zero Fabricated Social Proof**: Never invent fake client testimonials or fake client logos. Include real verified work (`https://simply1git.github.io/pradya-cafe-house/`) and interactive slots for future real reviews.
5. **Preserve Clean Git Source (`main`)**: Keep `index.html` pointing to `/src/main.jsx`, keep `public/.nojekyll` present for GitHub Pages, and never commit compiled `dist/` or `assets/` clutter to `main`.

---

## 2. CSS & Mobile Responsive Guardrails

- **Valid Tailwind Opacities Only**: Use valid Tailwind v3 opacities (`/90`, `/95`, or `/[0.92]`)—never non-standard tokens like `/92` or `/98` that silently render transparent headers.
- **Prevent Mobile Grid Blowout**: Always pair `lg:grid-cols-12` with `grid-cols-1` and `min-w-0` on grid children so `375px` mobile viewports never clip horizontally.
- **No Squished Flex Buttons**: Inside `flex flex-col sm:flex-row`, use `w-full sm:w-auto sm:flex-1` instead of bare `flex-1` so vertical stacking preserves full `44px+` button height.
- **Dark Mode Inputs & Accessibility**: Add `[color-scheme:dark]` on dark `<input type="date">` / `<select>` elements, use custom `<ChevronDown />` spacing, and bind every form `<label htmlFor>` to matching `id` and `name` attributes.
