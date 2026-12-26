# Cheetoz — Portfolio Redesign (V2)

**A bilingual, motion-driven product landing page rebuilt from React + Vite to Next.js + TypeScript.**

An independent Cheetoz portfolio concept by **Mohammad Borji**. The redesign highlights three chip flavors, a playful visual identity and a responsive product exploration experience.

[Original V1 repository](https://github.com/MohammadBorji83/Landing-Page-Cheetoz) · [Original V1 demo](https://landing-page-cheetoz.vercel.app/)

**[Live demo — V2 (Persian)](https://cheetoz-next-v2.vercel.app/) · [English version](https://cheetoz-next-v2.vercel.app/en/)**

## Preview

### Persian desktop (RTL)

![Persian landing page featuring the salt and vinegar flavor](screenshot/Screenshot%20%28226%29.png)

| Persian mobile (390px) | English desktop (1440px) |
| --- | --- |
| <img src="screenshot/mobile-fa.png" alt="Persian mobile landing page" width="270"> | <img src="screenshot/desktop-en.png" alt="English desktop landing page" width="750"> |

<details>
<summary>Explore more screens</summary>

**Flavor selection**

![Three selectable chip flavors](screenshot/Screenshot%20%28227%29.png)

**Brand story**

![Cheetoz story section](screenshot/Screenshot%20%28228%29.png)

**Snack collection**

![Snack collection and product cards](screenshot/Screenshot%20%28229%29.png)

</details>

## What's new in V2?

| Area | Original project (V1) | Redesigned project (V2) |
| --- | --- | --- |
| Framework | React + Vite | Next.js App Router + TypeScript |
| Styling | Tailwind CSS | Custom responsive CSS, typography and color system |
| Motion | Framer Motion | GSAP and ScrollTrigger; reduced-motion support |
| Localization | Original Persian experience | Persian RTL and English LTR with separate routes and shared content |
| Product exploration | Animated landing page | Interactive three-flavor hero, URL-linked selection, touch gestures and product details dialog |
| Delivery | Vite build | Prerendered static export; no backend or API keys |

## Features

- Persian and English experiences at `/` and `/en/`, respectively.
- Flavor-specific colors and artwork, interactive selectors and shareable flavor URLs.
- Illustrated product story, snack collection and native product details dialog.
- Responsive layout, mobile navigation, keyboard interaction, skip link and reduced-motion preference support.
- Locally hosted WebP assets and licensed fonts; static HTML export.

## Tech stack

Next.js 16 · React 19 · TypeScript · GSAP · CSS · Node.js / npm

## Getting started

Use Node.js 22 or 24 and npm (tested with Node.js 24).

```bash
git clone https://github.com/MohammadBorji83/Cheetoz-Next-V2.git
cd Cheetoz-Next-V2
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- Persian: `/`
- English: `/en/`
- Example flavor links: `/?flavor=salt`, `/en/?flavor=vinegar`

## Production build

```bash
npm run build
npm run typecheck
npm start
```

The build produces a static site in `out/`. Deploy it to a static host with directory index support, or import this repository into Vercel using the Next.js framework preset. No environment variables or database are required.

## Project structure

```text
app/
  (fa)/          Persian routes and metadata
  en/            English routes and metadata
  Art.tsx        Product artwork and SVG components
  Landing.tsx    Shared page and interactive components
  copy.ts        Localized content and product data
  motion.ts      GSAP and ScrollTrigger animations
  styles.css     Layout, design tokens and responsive styles
public/
  fonts/         Local fonts and font licenses
  media/         Optimized product artwork
screenshot/      Portfolio screenshots
```

## Verification

- Production build and TypeScript check passed locally.
- Tested the static export in Chrome at 390 × 844 (Persian RTL) and 1440 × 900 (English LTR).
- Both routes rendered without horizontal overflow or browser runtime/resource errors during the smoke test.
- Flavor switching updated the URL; product dialogs opened and closed with Escape in both locales.

## Credits

Concept and development: **Mohammad Borji**.

Product packaging images are reused from the [original portfolio project](https://github.com/MohammadBorji83/Landing-Page-Cheetoz). Decorative cutouts were generated for the concept. Brand names and packaging belong to their respective owners; this is an unofficial redesign, not an official Cheetoz website.

Lalezar, Vazirmatn, Anton and DM Sans are served locally. Their licenses are included in `public/fonts/`.
