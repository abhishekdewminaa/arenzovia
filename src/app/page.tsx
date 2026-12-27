import type { Metadata } from "next";
import Link from "next/link";
import { HeroActionDock } from "@/components/HeroActionDock";
import { HomeDirectory } from "@/components/HomeDirectory";
import { SITE_CONFIG } from "@/config/site";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { REGION_TIERS } from "@/data/states";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
  },
};

const FEATURED_PROJECTS = [
  {
    slug: "roof-replacement-cost-calculator",
    image: "/images/feat-roofing.jpg",
    alt: "Renovated American Craftsman home with new architectural asphalt shingle roof",
  },
  {
    slug: "kitchen-remodel-cost-calculator",
    image: "/images/feat-kitchen.jpg",
    alt: "Newly remodeled American kitchen with white oak cabinets and quartz countertops",
  },
  {
    slug: "bathroom-remodel-cost-calculator",
    image: "/images/feat-bathroom.jpg",
    alt: "Remodeled spa-inspired primary bathroom with frameless glass shower and double oak vanity",
  },
  {
    slug: "fence-installation-cost-calculator",
    image: "/images/feat-fence.jpg",
    alt: "Newly installed 6-foot Western red cedar horizontal privacy fence in suburban backyard",
  },
];

export default function HomePage() {
  const featured = FEATURED_PROJECTS.map((item) => {
    const calc = getCalculatorBySlug(item.slug);
    return calc ? { ...item, calc } : null;
  }).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.url}/`,
        logo: `${SITE_CONFIG.url}/images/hero-renovation.jpg`,
        email: SITE_CONFIG.contactEmail,
        telephone: "+1-800-555-0199",
        address: {
          "@type": "PostalAddress",
          streetAddress: "600 Congress Ave",
          addressLocality: "Austin",
          addressRegion: "TX",
          postalCode: "78701",
          addressCountry: "US",
        },
        description: SITE_CONFIG.description,
        sameAs: ["https://github.com/abhishekdewminaa/arenzovia"],
        contactPoint: {
          "@type": "ContactPoint",
          email: SITE_CONFIG.contactEmail,
          telephone: "+1-800-555-0199",
          contactType: "customer support",
          areaServed: "US",
          availableLanguage: "English",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: `${SITE_CONFIG.url}/`,
        name: SITE_CONFIG.name,
        publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_CONFIG.url}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "OfferCatalog",
        name: "2027 US Home Repair & Remodeling Cost Calculators & Marketplace",
        url: `${SITE_CONFIG.url}/`,
        itemListElement: [
          {
            "@type": "Offer",
            name: "Standard 45-Day Classified Listing",
            price: "0",
            priceCurrency: "USD",
            url: `${SITE_CONFIG.url}/classifieds/post/`,
          },
          {
            "@type": "Offer",
            name: "Featured Classified Placement",
            price: "29",
            priceCurrency: "USD",
            url: `${SITE_CONFIG.url}/classifieds/pricing/`,
          },
          {
            "@type": "Offer",
            name: "Pro Bundle (Featured + Verified License)",
            price: "49",
            priceCurrency: "USD",
            url: `${SITE_CONFIG.url}/classifieds/pricing/`,
          },
        ],
      },
    ],
  };

  return (
    <div className="w-full pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* PATTERN 1 (FRANKLIN AZZI STYLE): OVERSIZED ARCHITECTURAL SEARCH MASTHEAD */}
      <section aria-label="Search Masthead" className="w-full bg-[#FAF8F5] px-6 pb-10 pt-10 lg:px-12 lg:pt-14 xl:px-16">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl xl:text-6xl xl:leading-[1.05]">
            Plan your home project with real 2027 numbers.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base">
            15 itemized US cost calculators, 50-state labor multipliers, and a local contractor &amp;
            materials classifieds board.
          </p>
        </div>

        <HeroActionDock />
      </section>

      {/* 1PX HORIZONTAL INDEX BAR + IMMEDIATE 4-COLUMN SHARP PHOTO GRID (ABOVE THE FOLD) */}
      <section aria-labelledby="featured-heading" className="w-full border-y border-[#111827]/15 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD5] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] lg:px-12 xl:px-16">
          <h2 id="featured-heading" className="text-[#111827]">
            Featured 2027 Cost Calculators
          </h2>
          <div className="flex flex-wrap items-center gap-6 text-[#6B7280]">
            <a href="#calculators" className="hover:text-[#111827]">
              All 15 Tools
            </a>
            <Link href="/classifieds/" className="hover:text-[#111827]">
              Local Classifieds
            </Link>
            <Link href="/blog/" className="hover:text-[#111827]">
              2027 Guides
            </Link>
          </div>
        </div>

        <div className="grid gap-px bg-[#E2DDD5] sm:grid-cols-2 lg:grid-cols-4">
          {featured.map(({ calc, image, alt }) => (
            <Link
              key={calc.slug}
              href={`/${calc.slug}/`}
              className="group flex flex-col bg-white transition-colors hover:bg-[#FAF8F5]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EAE6DD]">
                <img
                  src={image}
                  alt={alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    {calc.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#111827] group-hover:text-[#C84B17]">
                    {calc.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B7280]">{calc.avgUnitSummary}</p>
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-[#EAE6DD] pt-3.5">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      2027 Typical
                    </span>
                    <span className="text-sm font-bold text-[#111827] tabular-nums">
                      {calc.typicalTotalSummary}
                    </span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C84B17]">
                    Open
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FULL-SCREEN MAIN CONTENT CONTAINER (8pt Spacing System) */}
      <div className="w-full px-6 lg:px-12 xl:px-16">
        {/* ASYMMETRIC 9/3 DIRECTORY + SIDEBAR */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-16 lg:col-span-9">
            <div>
              <div className="mb-6">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
                  All 15 Home Cost Calculators
                </h2>
              </div>
              <HomeDirectory calculators={ALL_CALCULATORS} />
            </div>

            {/* 2027 Master Cost Table */}
            <section className="rounded-xs border border-[#E2DDD5] bg-white p-6 sm:p-8">
              <div className="border-b border-[#EAE6DD] pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  National Reference Ledger
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#111827]">
                  2027 Master US Home Cost Overview
                </h2>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Quick-scan national ranges across all 15 projects. Select any row to customize
                  size and US state.
                </p>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#111827] text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                      <th className="py-3 pr-4">Project</th>
                      <th className="px-4 py-3">2027 Typical Range</th>
                      <th className="px-4 py-3">Unit Benchmark</th>
                      <th className="py-3 pl-4 text-right">Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE6DD]">
                    {ALL_CALCULATORS.map((calc) => (
                      <tr key={calc.slug} className="transition-colors hover:bg-[#FAF8F5]">
                        <td className="py-4 pr-4">
                          <Link
                            href={`/${calc.slug}/`}
                            className="font-bold text-[#111827] hover:text-[#C84B17]"
                          >
                            {calc.shortTitle}
                          </Link>
                          <span className="block text-xs text-[#6B7280]">{calc.category}</span>
                        </td>
                        <td className="px-4 py-4 font-semibold text-[#111827] tabular-nums">
                          {calc.typicalTotalSummary}
                        </td>
                        <td className="px-4 py-4 text-sm text-[#4B5563] tabular-nums">
                          {calc.avgUnitSummary}
                        </td>
                        <td className="py-4 pl-4 text-right text-sm font-medium text-[#374151]">
                          {calc.typicalTimeline}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR — FLAT RECTANGULAR BLOCKS */}
          <aside className="min-w-0 space-y-6 lg:sticky lg:top-24 lg:col-span-3">
            <div className="rounded-xs bg-[#111827] p-6 text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D1D5DB]">
                Local Marketplace
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold leading-snug text-white">
                Buy, Sell &amp; Hire Locally
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                Browse licensed US contractors, homeowner job requests with attached cost ledgers,
                or surplus building materials in your state.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/classifieds/"
                  className="inline-flex items-center justify-center rounded-xs bg-[#C84B17] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
                >
                  Browse Classifieds
                </Link>
                <Link
                  href="/classifieds/post/"
                  className="inline-flex items-center justify-center rounded-xs border border-white/25 px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-white/10"
                >
                  Post Free 45-Day Ad
                </Link>
              </div>
            </div>

            <div className="rounded-xs border border-[#E2DDD5] bg-white p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                Regional Labor Multipliers
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#111827]">
                2027 US Market Index
              </h3>
              <div className="mt-4 divide-y divide-[#EAE6DD]">
                {REGION_TIERS.map((tier) => (
                  <div key={tier.id} className="flex items-start justify-between gap-3 py-3">
                    <div>
                      <span className="block text-xs font-bold text-[#111827]">{tier.label}</span>
                      <span className="block text-xs text-[#6B7280]">{tier.examples}</span>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#111827] tabular-nums">
                      {tier.multiplier.toFixed(2)}×
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xs border border-[#E2DDD5] bg-[#F3F1EC] p-6">
              <h3 className="font-display text-base font-bold text-[#111827]">
                Editorial Independence
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Arenzovia never sells your phone number to call centers or hides costs behind email
                walls. Read our{" "}
                <Link href="/about/" className="font-semibold text-[#111827] underline">
                  pricing methodology
                </Link>{" "}
                or{" "}
                <Link href="/disclaimer/" className="font-semibold text-[#111827] underline">
                  estimate disclaimer
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
