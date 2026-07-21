# Tim Denning — "Ember Edition"

A rebuilt, modernised front-end for [timdenning.com](https://timdenning.com/) — pure **HTML, CSS and vanilla JavaScript**. No frameworks, no build step, no dependencies.

## Design system

| Token | Value |
| --- | --- |
| Display type | Archivo 500–900 |
| Body type | Inter 400–600 |
| Mono / labels | JetBrains Mono |
| Accent ("ember") | `#ff5a1f` → `#b83208` |
| Ink | `#08090b` → `#343a45` |
| Paper | `#f7f5f2` |

Everything is driven by CSS custom properties in `:root`, with a full `[data-theme="dark"]` override. Type scales use fluid `clamp()` steps, so nothing needs breakpoint-by-breakpoint tuning.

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
- Testimonials are placeholder copy with anonymised attribution — swap in real approved quotes before going live.
- Portraits/imagery are CSS-generated placeholders; drop real assets into `assets/img/`.

---

Designed & developed by [developerstudio.org](https://developerstudio.org)
