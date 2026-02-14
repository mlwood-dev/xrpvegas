# XRPLasVegas 2026 - Redesigned Site

A modern, high-performance redesign of [xrplasvegas.com](https://xrplasvegas.com/), inspired by contemporary crypto conference marketing pages (e.g. ETHDenver). Built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command    | Description                    |
|-----------|--------------------------------|
| `npm run dev`    | Start Vite dev server          |
| `npm run build`  | Production build to `dist/`    |
| `npm run preview`| Preview production build       |

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** – build tooling
- **Tailwind CSS** – styling and design tokens
- **Framer Motion** – scroll and entrance animations

## Project Structure

```
src/
  components/   # Nav, Hero, Countdown, About, Topics, Speakers, Testimonials, FAQ, Footer, etc.
  data/         # content.ts – copy, links, FAQ, speakers, testimonials
  index.css     # Tailwind + global styles
  App.tsx       # Page composition
  main.tsx      # Entry
```

## Deployment

The output is static. Deploy the `dist/` folder to any static host:

- **Vercel:** `vercel` or connect the repo
- **Netlify:** drag-and-drop `dist` or connect repo with build command `npm run build` and publish directory `dist`
- **GitHub Pages:** use `npm run build` then push `dist` contents to `gh-pages` or use a GitHub Action

## Content and Links

- Ticket registration: [reg.eventmobi.com/XRPLV26](https://reg.eventmobi.com/XRPLV26)
- Hotel booking: link in `src/data/content.ts` (`roomUrl`)
- FAQ, speakers, and sponsors content are in `src/data/content.ts`; update there to change copy or URLs.

## Images

Placeholder images are used by default so the site works without hosting assets:

- **Hero / About / Gallery:** [picsum.photos](https://picsum.photos) (seeded for consistent placeholders).
- **Speaker avatars:** [ui-avatars.com](https://ui-avatars.com) (initials on brand-color background).

To use real assets from xrplasvegas.com or your own CDN:

1. Set env vars before build: `VITE_HERO_IMAGE` and `VITE_ABOUT_IMAGE` (full URLs).
2. Or edit `src/data/images.ts` to replace `heroImage`, `aboutImage`, and `galleryImages`.
3. For speaker photos, add a `photo` field to each speaker in `src/data/content.ts` and use it in `Speakers.tsx` when present.

## Browser Support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Smooth scroll and CSS custom properties are used.
