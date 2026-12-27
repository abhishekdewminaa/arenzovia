# arenzovia.com — 2026 US Home Repair & Remodeling Cost Calculators

Static-exported **Next.js 15 (App Router + TypeScript + Tailwind CSS)** web application built for fast US SEO ranking, clean Google AdSense approval, and Phase 2 programmatic 50-state scaling.

## Included in Phase 1 (AdSense Launch Pack)
- **Homepage Directory (`/`)**: Instant search + category filters (`All`, `Exterior`, `Interior`, `Systems`), 2026 Master Cost Overview Table, and Regional Multiplier guide.
- **15 Complete Interactive US Calculators**:
  - Exterior: Roof Replacement, Fence Installation, Deck Building, Siding Replacement, Window Replacement, Driveway Replacement, Gutter Installation.
  - Interior: Interior Painting, Kitchen Remodel, Bathroom Remodel, Flooring Replacement, Basement Finishing.
  - Systems: HVAC & AC Replacement, Whole-Home Lighting, Water Heater Replacement.
- **5 Trust Pages**: `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`.
- **Technical SEO**: `WebApplication`, `FAQPage`, and `BreadcrumbList` JSON-LD on every calculator, canonical URLs, trailing slashes, static `sitemap.xml`, and `robots.txt`.

## Commands
```bash
npm install
npm run dev      # Local development server
npm run build    # Static export to ./out/ (deploy to Hostinger, Vercel, or Cloudflare Pages)
```

## Enabling Google AdSense (After Approval)
1. Copy `.env.example` to `.env.local` and set:
   ```env
   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   ```
2. Rebuild (`npm run build`). `<AdSlot />` components automatically activate below the calculator receipt, in-article, and pre-FAQ (never between inputs and output).

## Enabling Phase 2: 50-State Programmatic SEO Pages (750 Pages)
1. Set `enableStatePages: true` in `src/config/site.ts`.
2. Add `src/app/[slug]/[state]/page.tsx` using `ALL_CALCULATORS`, `US_STATES`, and `<CalculatorPageView config={config} stateData={stateData} />`.
3. Rebuild (`npm run build`) — `sitemap.ts` automatically includes all state URLs when `enableStatePages` is `true`.
