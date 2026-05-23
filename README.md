# Abhishek Kumar - Personal Website

A minimal personal site built with Next.js, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customize

### Profile picture

Replace [`public/profile.png`](public/profile.png) with your photo. Keep the same filename, or update the `src` in [`app/page.tsx`](app/page.tsx).

Recommended size: at least 80x80px (displayed at 40x40px).

### Links

All placeholder URLs live at the top of [`app/page.tsx`](app/page.tsx) in the `LINKS` object. Update handles and URLs for:

- X, Instagram, LinkedIn, Calendar, Email
- Invook, IIT JEE, CodeChef, Amazon, Y Combinator, Carpedium

### About me

Edit the paragraph copy in [`app/page.tsx`](app/page.tsx).

### Brand icons

Inline link badges are in [`components/BrandBadge.tsx`](components/BrandBadge.tsx). Swap letter/color badges for real favicons in [`public/icons/`](public/icons/) when ready.

## Build

```bash
npm run build
npm start
```

## Design

- Background: `#171717`
- Text: `#ffffff`
- Font sizes: 16px (body, links, name), 14px (labels, footer)
- Font weights: 400 (normal), 500 (medium, name only)
