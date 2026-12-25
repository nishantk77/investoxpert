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
    layout.tsx      root layout: fonts, metadata, global styles
    page.tsx        homepage: one line per section
    globals.css     Tailwind import and design tokens (colours, fonts, shadows)
    icon.svg        browser tab icon
  components/
    shared
      Container.tsx         centres content and limits it to 1120px
      SectionHeading.tsx    label, title and subtitle
      MediaCard.tsx         image card used by insights and awards
    sections, in page order
      Hero, TrustedDevelopers, FeaturedProjects, ExploreMarket,
      MarketIntelligence, Awards, ConsultationBanner, WhyInvestoXpert,
      OurPresence, VideoTestimonials, PastEvents, InvestmentJourney,
      WhatWeStandFor, ConnectBanner, FaqSection, Footer
    Client Components, used inside the sections above
      PropertySearch.tsx    Buy, Rent and AI tabs in the hero
      InsightsCarousel.tsx  arrows that move the insight cards
      EventsCarousel.tsx    arrows that move the event photos
      FaqAccordion.tsx      opens one answer at a time
public/
  images/   photos, converted to WebP
  logos/    brand and developer logos
  icons/    SVG icons, most of them exported from Figma
```

All component files sit directly in `src/components`. The grouping above is only to explain them.

## Implementation approach

- **One component per section.** `page.tsx` only lists the sections in order, so the page can be read top to bottom in a few lines.
- **Shared pieces are written once.** `Container`, `SectionHeading` and `MediaCard` are reused instead of repeating the same classes.
- **Content is kept as data.** Lists such as developers, projects, offices and FAQs are arrays at the top of each file and rendered with `map`. Adding or changing an item means editing the array, not the markup. In a real project this data would come from an API.
- **Design tokens.** Colours, fonts and card shadows are defined once in `globals.css` and used through Tailwind classes such as `bg-primary` and `text-heading`.
- **Images.** All photos use `next/image`, which serves the right size for each screen and lazy loads images below the fold. The hero image is preloaded because it is the first thing visible.
- **Fonts.** Poppins is the main font. The design uses Inter for the small text on cards and badges, so Inter is loaded too, without preloading because it is only needed below the hero. Both come through `next/font`, so they are self-hosted and do not cause layout shift.
- **Responsiveness.** Styles are written mobile first. Classes without a prefix apply to phones, and `sm:`, `lg:` and `xl:` classes adjust the layout for larger screens. The Figma file has only a 1440px desktop frame, so the tablet and mobile layouts are not from the design. They keep the same order and hierarchy.
- **Semantic HTML and accessibility.** One `h1` on the page, `h2` for section headings, `h3` for cards, `alt` text on images, real buttons for tabs, carousels and the accordion, with `aria-expanded` and `aria-pressed` where they apply.

## My understanding of SSR and the App Router

**App Router.** Routing is based on folders inside `app`. `page.tsx` is the UI for a route and `layout.tsx` wraps the pages below it, so shared things like the font and metadata are defined once in the root layout.

**Server Components.** In the App Router every component is a Server Component by default. It runs on the server and sends ready HTML to the browser, with no JavaScript shipped for that component. Almost everything on this page is a Server Component.

**Client Components.** State and browser events need a Client Component, which starts with `"use client"`. Only four small components here use it: `PropertySearch`, `InsightsCarousel`, `EventsCarousel` and `FaqAccordion`. Each one sits inside a section that stays on the server, so very little JavaScript reaches the browser. Client Components are still rendered to HTML on the server first. For example, the FAQ answers are in the HTML from the start and are only hidden until opened, so search engines can read them.

**SSR and static rendering.** With server-side rendering the HTML is generated on the server instead of in the browser. This gives a faster first paint and lets search engines read the full content, which matters for a real estate site that depends on SEO.

This homepage has no data that changes per request, so Next.js prerenders it once at build time (static rendering) and Vercel serves it from the CDN. If the project list came from an API and had to be fresh on every visit, the page would fetch that data in a Server Component and be rendered on the server for each request.

**Metadata.** The page title and description are exported from `layout.tsx` with the Metadata API, so they are part of the server-rendered HTML.

## Checks

- Compared with the Figma frame at 1440px. Font sizes, weights and colours come from the Figma properties, and text positions were measured to be within a few pixels of the design.
- Checked at 360, 390, 640, 768, 1024, 1280 and 1920px with no sideways scrolling.
- PageSpeed Insights on the live site (25 December 2026), same scores on mobile and desktop: Performance 100, Accessibility 96, Best Practices 100, SEO 100. The missing accessibility points are for light grey text whose colour comes from the design.

## Assumptions and decisions

- Fixed small typos from the design: "Resendential" to "Residential", "Procession" to "Possession", "Click heer" to "Click Here", "Your journey start here" to "Your journey starts here" and "InvestXpert" to "InvestoXpert" in the FAQ. The footer had two columns named "Contact Us", so the one with page links is "Quick Links". Happy to revert any of these.
- The design has only the FAQ questions. The answers are short placeholder text and should be replaced with the company's own.
- No video files were provided, so the play buttons on the testimonials are only visual.
- Project filters, "View Details" and links to pages outside this assignment (Careers, Blog, Privacy Policy and similar) are also only visual.
- Some Figma sizes are fractional (for example 15.36px). I rounded them to one decimal place.
- The "Our trusted developers" line uses Manrope in the design. I used Inter there instead of loading a third font for three words.
- In three places the design is slightly off its own grid (project cards, insight cards and the main play button). I lined them up with the page grid.
- Arrows, search and play icons come from lucide-react. A few small icons were not in the exported assets (building, phone, mail, sparkles, calendar, attendees and the question mark), so they are redrawn as SVG to match the design.
