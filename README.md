# Tim Denning — "Ember Edition"

A rebuilt, modernised front-end for [timdenning.com](https://timdenning.com/) — pure **HTML, CSS and vanilla JavaScript**. No frameworks, no build step, no dependencies.

## Design system

Extracted from the live site (Divi theme CSS + Google Fonts request), not invented:

| Token | Value | Where it came from |
| --- | --- | --- |
| Display / UI | **Montserrat** 400–900 | `et-builder-googlefonts` request |
| Editorial | **Libre Caslon Text** 400/700 + italic | used for blockquotes and callouts |
| Labels | **Quicksand** 500–700 | third family in the same request |
| Black | `#000000` | footer + button fills |
| White | `#ffffff` | button ring, page bg |
| Red (accent) | `#c00000` | button hover, link hover |
| Red (hot) | `#e02b20` | secondary accent |
| Greys | `#f3f3f3` `#e2e2e2` | section fills |

Type scale is anchored to the site's real desktop sizes — h1 65px, h2 36px, h3 28px, h4 24px, body 19px — expressed as fluid `clamp()` steps so it degrades cleanly instead of needing per-breakpoint overrides.

Signature details carried over: the **pill button with a thick white ring that flips red on hover**, **underlined body links**, and the **black left-rule Libre Caslon pull-quote**.

Everything is driven by CSS custom properties in `:root`, with a full `[data-theme="dark"]` override.

## Assets

Real brand assets pulled from `timdenning.com/wp-content/uploads/` into `assets/img/` — logo, portrait, bench photo, BURN cover, the CNBC/Business Insider/Entrepreneur press strip, the free-course still, and the favicon. All belong to Tim Denning and are here for the redesign pitch.

## Components built

- **Sticky nav** with scroll progress bar, scrollspy, and a circular-reveal mobile drawer
- **Hero** — kinetic masked headline, parallax glows, 3D tilt card, animated count-up stats
- **Infinite marquee** of press mentions
- **Bento grid** of metrics with animated sparkline
- **Book showcase** with a CSS-only 3D cover and animated flame
- **Tabs** with a sliding thumb + full keyboard (arrow / home / end) support
- **Sortable comparison table** with animated effort bars
- **Carousel** — snap scrolling, drag-to-scroll, progress rail, disabled-state arrows
- **Filterable blog grid**
- **Timeline**, **accordion FAQ**, **validated subscribe form**
- **Dark / light theme** persisted to `localStorage`

## Accessibility

Semantic landmarks, skip link, ARIA tablist/tabpanel wiring, `aria-sort` on table headers, visible focus rings, `aria-live` form feedback, and a full `prefers-reduced-motion` bail-out.

## Structure

```
index.html
assets/
  css/styles.css
  js/main.js
vercel.json
```

## Run locally

Open `index.html` directly, or serve it:

```bash
npx serve .
```

## Deploy (Vercel)

It's a static site — import the repo in Vercel and accept the defaults. No build command, output directory is the repo root. `vercel.json` sets caching headers and basic security headers.

## Notes

- The subscribe form is front-end only; point it at a real endpoint in `assets/js/main.js` (search for `No backend wired up`).
- Testimonials are placeholder copy with role-based attribution — swap in the real approved quotes and match each one to the correct person's photo before going live.
- Blog cards reuse existing photography as stand-ins; drop the real post thumbnails into `assets/img/`.

---

Designed & developed by [developerstudio.org](https://developerstudio.org)
