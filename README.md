# InvestoXpert Homepage

Homepage built from the Figma design "Investoxpert Final" with Next.js, TypeScript and Tailwind CSS.

- Live: https://investoxpert-nishant.vercel.app
- Design: https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1

## Tech stack

- Next.js 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS 4
- lucide-react for small icons
- Deployed on Vercel

## Setup

Requires Node.js 20 or newer.

```bash
git clone https://github.com/nishantk77/investoxpert.git
cd investoxpert
npm install
npm run dev
```

Open http://localhost:3000

Other commands:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint
```

## Project structure

```
src/
  app/
    layout.tsx      root layout: font, metadata, global styles
    page.tsx        homepage: one line per section
    globals.css     Tailwind import and design tokens (colours, font)
  components/
    Container.tsx       centres content and limits it to 1120px
    SectionHeading.tsx  label, title and subtitle used by most sections
    Hero.tsx
    TrustedDevelopers.tsx
    FeaturedProjects.tsx
public/
  images/   photos, converted to WebP
  logos/    brand and developer logos
  icons/    icons exported from Figma
```

## Implementation approach

- **One component per section.** `page.tsx` only lists the sections in order, so the page can be read top to bottom in a few lines.
- **Shared pieces are written once.** `Container` and `SectionHeading` are reused across sections instead of repeating the same classes.
- **Content is kept as data.** Lists such as developers, filters and projects are arrays at the top of each file and rendered with `map`. Adding or changing an item means editing the array, not the markup. In a real project this data would come from an API.
- **Design tokens.** Brand colours and the font are defined once in `globals.css` and used through Tailwind classes such as `bg-primary` and `text-heading`.
- **Images.** All photos use `next/image`, which serves the right size for each screen and lazy loads images below the fold. The hero image is preloaded because it is the first thing visible.
- **Font.** Poppins is loaded with `next/font`, so it is self-hosted and does not cause layout shift.
- **Responsiveness.** Styles are written mobile first. Classes without a prefix apply to phones, and `sm:` and `lg:` classes adjust the layout for tablets and desktops. The Figma file has only a 1440px desktop frame, so I designed the tablet and mobile layouts myself, keeping the same order and hierarchy.
- **Semantic HTML.** One `h1` on the page, `h2` for section headings, `h3` for cards, `alt` text on images.

## My understanding of SSR and the App Router

**App Router.** Routing is based on folders inside `app`. `page.tsx` is the UI for a route and `layout.tsx` wraps the pages below it, so shared things like the font and metadata are defined once in the root layout.

**Server Components.** In the App Router every component is a Server Component by default. It runs on the server and sends ready HTML to the browser, with no JavaScript shipped for that component. Everything on this page so far is a Server Component.

**Client Components.** A component becomes a Client Component only when it starts with `"use client"`. That is needed for state and browser events, for example the search tabs, carousels and the FAQ accordion. I keep these small so the rest of the page stays server rendered.

**SSR and static rendering.** With server-side rendering the HTML is generated on the server instead of in the browser. This gives a faster first paint and lets search engines read the full content, which matters for a real estate site that depends on SEO.

This homepage has no data that changes per request, so Next.js prerenders it once at build time (static rendering) and Vercel serves it from the CDN. If the project list came from an API and had to be fresh on every visit, the page would fetch that data in a Server Component and be rendered on the server for each request.

**Metadata.** The page title and description are exported from `layout.tsx` with the Metadata API, so they are part of the server-rendered HTML.

## Assumptions and decisions

- Fixed small typos from the design: "Resendential" to "Residential" and "Procession" to "Possession". Happy to revert if they are intentional.
- Some Figma sizes are fractional (for example 15.36px). I rounded them to the nearest whole value.
- The design uses Inter and Manrope in a few small places. I used Poppins everywhere to keep one font file and a consistent look.
- Common icons (arrows, search, chevrons) come from lucide-react instead of being exported one by one from Figma.
- Filters, tabs and "View Details" buttons are presentational, since the assignment covers the homepage UI only.