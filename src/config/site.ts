export const SITE_CONFIG = {
  name: "Arenzovia",
  domain: "arenzovia.com",
  url: "https://arenzovia.com",
  tagline: "2027 US Home Repair & Remodeling Cost Calculators",
  description:
    "Free, itemized 2027 US home repair and remodeling cost calculators with regional labor multipliers, DIY vs. Pro comparisons, and transparent material-to-labor breakdowns.",
  pricingYear: 2027,
  lastUpdatedDisplay: "2027 Estimates",
  pricingBasisNote: "2027 cost estimates based on 2026 US data + projected inflation",
  editorialAuthor: "Arenzovia Editorial Team",
  /**
   * Only these states get indexable state calculator pages (unique local depth).
   * All other state pages stay live but are noindex,follow to avoid scaled/duplicate content.
   */
  indexedStateSlugs: [
    "california",
    "texas",
    "florida",
    "new-york",
    "pennsylvania",
    "illinois",
    "ohio",
    "georgia",
    "north-carolina",
    "arizona",
  ] as readonly string[],
  lastUpdatedIso: "2026-12-27",
  contactEmail: "hello@arenzovia.com",
  /**
   * Phase 2 Programmatic SEO Toggle:
   * Keep `false` for initial Google AdSense approval (15 deep national calculators + 5 trust pages).
   * Flip to `true` after approval to statically export all 50 US state pages per calculator (750 pages).
   */
  enableStatePages: true,
  /**
   * Set NEXT_PUBLIC_ADSENSE_CLIENT="ca-pub-XXXXXXXXXXXXXXXX" in your environment when approved.
   * When empty, AdSlot components render nothing (zero empty boxes or layout shift).
   */
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "",
} as const;
