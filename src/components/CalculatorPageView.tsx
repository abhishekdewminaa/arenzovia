import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Info,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SEED_BLOG_POSTS } from "@/data/blog-posts";
import { getRelatedCalculators } from "@/data/calculators";
import { getStateLocalGuide } from "@/data/state-local-guides";
import { US_STATES } from "@/data/states";
import { formatCurrency, formatUnitPrice } from "@/lib/pricing";
import { CalculatorConfig, StatePricingData } from "@/types/calculator";
import { AdSlot } from "./AdSlot";
import { CalculatorEngine } from "./CalculatorEngine";
import { EmbedCalculatorBox } from "./EmbedCalculatorBox";
import { CalculatorJsonLd } from "./JsonLd";
import { LocalClassifiedsStrip } from "./LocalClassifiedsStrip";

interface CalculatorPageViewProps {
  config: CalculatorConfig;
  stateData?: StatePricingData;
}

export function CalculatorPageView({ config, stateData }: CalculatorPageViewProps) {
  const related = getRelatedCalculators(config.relatedSlugs);
  const relatedGuides = SEED_BLOG_POSTS.filter(
    (p) => p.relatedCalculatorSlug === config.slug
  ).slice(0, 4);
  const multiplier = stateData ? stateData.multiplier : 1.0;
  const localGuide = getStateLocalGuide(stateData?.slug);
  const displayFaqs = localGuide ? [...localGuide.stateFaqs, ...config.faqs] : config.faqs;

  const headingTitle = stateData
    ? `${config.shortTitle} Cost Calculator in ${stateData.name} (${SITE_CONFIG.pricingYear} Prices)`
    : config.title;

  return (
    <div className="w-full px-6 pb-24 pt-6 lg:px-12 lg:pb-14 xl:px-16">
      <CalculatorJsonLd config={config} stateData={stateData} />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#627D98]"
      >
        <Link href="/" className="hover:text-[#102A43] hover:underline">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#9FB3C8]" />
        <Link href={`/${config.slug}/`} className="hover:text-[#102A43] hover:underline">
          {config.shortTitle} Cost Calculator
        </Link>
        {stateData && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-[#9FB3C8]" />
            <span className="font-semibold text-[#102A43]">{stateData.name}</span>
          </>
        )}
      </nav>

      {/* Editorial Publication Header */}
      <header className="mb-6">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em]">
          <span className="text-[#1B5E4A]">{config.category} Cost Guide</span>
          <span className="text-[#BCCCDC]">·</span>
          <span className="text-[#627D98]">{SITE_CONFIG.lastUpdatedDisplay}</span>
          {stateData && (
            <>
              <span className="text-[#BCCCDC]">·</span>
              <span className="text-[#102A43]">
                {stateData.name} Index: {stateData.multiplier.toFixed(2)}×
              </span>
            </>
          )}
        </div>

        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#102A43] sm:text-[40px] sm:leading-[1.12]">
          {headingTitle}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#334E68] sm:text-base">
          {stateData
            ? `Calculate localized ${SITE_CONFIG.pricingYear} ${config.shortTitle.toLowerCase()} costs in ${stateData.name} (${stateData.exampleCity} & statewide). ${stateData.climateCodeNote}`
            : config.intro}
        </p>

        {/* Editorial Byline & Standards Strip */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#627D98]">
          <span>
            By <strong className="font-semibold text-[#102A43]">{SITE_CONFIG.editorialAuthor}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Last updated{" "}
            <time dateTime={SITE_CONFIG.lastUpdatedIso}>
              {new Date(SITE_CONFIG.lastUpdatedIso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
            </time>
          </span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.pricingBasisNote}</span>
          <span aria-hidden="true">·</span>
          <Link href="/about/" className="font-semibold text-[#1B5E4A] hover:underline">
            Methodology
          </Link>
        </div>
      </header>

      {/* Financial-Times-Style 4-Column Hairline KPI Ledger Strip */}
      <div className="mb-7 grid grid-cols-2 border-y border-[#102A43]/25 bg-white lg:grid-cols-4 lg:divide-x lg:divide-[#E5E1D8]">
        <div className="border-b border-r border-[#E5E1D8] p-4 lg:border-b-0 lg:border-r-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
            Typical 2027 Total
          </span>
          <p className="mt-1 text-sm font-bold text-[#102A43] tabular-nums sm:text-base">
            {config.typicalTotalSummary}
          </p>
        </div>
        <div className="border-b border-[#E5E1D8] p-4 lg:border-b-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
            Average Unit Rate
          </span>
          <p className="mt-1 text-sm font-bold text-[#102A43] tabular-nums sm:text-base">
            {config.avgUnitSummary}
          </p>
        </div>
        <div className="border-r border-[#E5E1D8] p-4 lg:border-r-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
            DIY Potential Savings
          </span>
          <p className="mt-1 text-sm font-bold text-[#1B5E4A] tabular-nums sm:text-base">
            {config.diySavingsSummary}
          </p>
        </div>
        <div className="p-4">
          <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
            Typical Timeline
          </span>
          <p className="mt-1 text-sm font-bold text-[#102A43] tabular-nums sm:text-base">
            {config.typicalTimeline}
          </p>
        </div>
      </div>

      {/* ABOVE-THE-FOLD INTERACTIVE CALCULATOR */}
      <CalculatorEngine config={config} initialStateData={stateData} />

      {/* AdSense-Safe Slot 1: Below Calculator Result */}
      <AdSlot position="post-calculator" />

      {/* 2027 US Cost Reference Table */}
      <section className="mt-12 border border-[#E5E1D8] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E5E1D8] pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
              2027 Reference Pricing
            </span>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#102A43]">
              2027 {stateData ? `${stateData.name}` : "US"} {config.shortTitle} Cost Table
            </h2>
          </div>
          <span className="text-xs font-medium text-[#627D98]">
            {config.pricingMode === "per_unit"
              ? `Installed rates per ${config.unitSingular}`
              : `Project range (${config.defaultSize.toLocaleString()} ${config.unitLabel} baseline)`}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#102A43] text-[11px] font-bold uppercase tracking-wider text-[#486581]">
                <th className="py-3 pr-4">Material / Scope</th>
                <th className="px-3 py-3">Low</th>
                <th className="px-3 py-3">Midpoint</th>
                <th className="px-3 py-3">High</th>
                <th className="py-3 pl-3 text-right">Lifespan / Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDEAE3]">
              {config.materials.map((mat) => {
                const lowAdj = mat.low * multiplier;
                const highAdj = mat.high * multiplier;
                const midAdj = (lowAdj + highAdj) / 2;
                const fmt = config.pricingMode === "per_unit" ? formatUnitPrice : formatCurrency;
                return (
                  <tr key={mat.id} className="hover:bg-[#FAF9F6]">
                    <td className="py-3.5 pr-4">
                      <span className="font-semibold text-[#102A43]">{mat.label}</span>
                      <span className="block text-xs text-[#627D98]">{mat.scopeNote}</span>
                    </td>
                    <td className="px-3 py-3.5 text-[#334E68] tabular-nums">{fmt(lowAdj)}</td>
                    <td className="px-3 py-3.5 font-bold text-[#1B5E4A] tabular-nums">
                      {fmt(midAdj)}
                    </td>
                    <td className="px-3 py-3.5 text-[#334E68] tabular-nums">{fmt(highAdj)}</td>
                    <td className="py-3.5 pl-3 text-right text-xs font-medium text-[#486581]">
                      {mat.lifespanOrTimeline}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Local Marketplace Classifieds Strip (Clearly Separated Third-Party Listings) */}
      <LocalClassifiedsStrip categorySlug={config.slug} categoryTitle={config.shortTitle} />

      {/* DIY vs Hire a Pro + Hidden Costs */}
      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="border border-[#E5E1D8] bg-white p-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
            Labor vs. Material Economics
          </span>
          <h2 className="mt-1 font-serif text-xl font-semibold text-[#102A43]">
            DIY vs. Hire a Pro Comparison
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#334E68]">{config.diyNote}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#EDEAE3] pt-4">
            <div className="border border-[#D5E6DF] bg-[#F4F8F6] p-3.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#1B5E4A]">
                DIY Materials Share
              </span>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#102A43] tabular-nums">
                ~{Math.round(config.diyCostPct * 100)}%
              </p>
              <p className="text-xs text-[#486581]">of installed pro total</p>
            </div>
            <div className="border border-[#E5E1D8] bg-[#FAF9F6] p-3.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
                Pro Labor Share
              </span>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#102A43] tabular-nums">
                ~{Math.round(config.laborSharePct * 100)}%
              </p>
              <p className="text-xs text-[#486581]">licensed crew &amp; warranty</p>
            </div>
          </div>
        </div>

        <div className="border border-[#E5E1D8] border-l-[3px] border-l-[#D4A039] bg-white p-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B45309]">
            Pre-Contract Checklist
          </span>
          <h2 className="mt-1 flex items-center gap-2 font-serif text-xl font-semibold text-[#102A43]">
            <AlertTriangle className="h-4 w-4 text-[#B45309]" />
            Hidden Costs to Watch For
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#334E68]">
            {config.hiddenCosts.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#EDEAE3] pt-3 text-xs leading-relaxed text-[#486581]">
            <strong className="font-semibold text-[#102A43]">Budgeting Rule:</strong> Set aside a{" "}
            <strong className="text-[#102A43]">10%–25% contingency reserve</strong> above your
            written bid for hidden wear discovered once work begins.
          </p>
        </div>
      </section>

      <AdSlot position="in-article" />

      {/* What Moves the Price */}
      <section className="mt-10 border border-[#E5E1D8] bg-white p-6 sm:p-8">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
          Pricing Drivers
        </span>
        <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#102A43]">
          What Moves {config.shortTitle} Prices in 2027?
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {config.costFactors.map((factor, index) => (
            <div key={factor.title} className="border-t-2 border-[#102A43]/20 pt-3.5">
              <span className="text-xs font-bold text-[#1B5E4A] tabular-nums">0{index + 1}</span>
              <h3 className="mt-1 text-sm font-bold text-[#102A43]">{factor.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#486581]">{factor.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Worked US Example Case Study */}
      <section className="mt-8 border border-[#102A43] border-t-[3px] border-t-[#D4A039] bg-[#102A43] p-6 text-white sm:p-8">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A039]">
          Worked 2027 US Example
        </span>
        <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-white">
          {config.workedExample.title}
        </h2>
        <p className="mt-1 text-xs text-[#BCCCDC]">
          {config.workedExample.location} · {config.workedExample.specs}
        </p>

        <div className="mt-5 divide-y divide-white/15 border-y border-white/15">
          {config.workedExample.lineItems.map((line) => (
            <div
              key={line.label}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
            >
              <span className="text-[#D9E2EC]">{line.label}</span>
              <span className="font-semibold text-white tabular-nums">{line.range}</span>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-base font-bold">
            <span>Estimated Total Range</span>
            <span className="font-serif text-lg text-[#D4A039] tabular-nums">
              {config.workedExample.totalRange}
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#D9E2EC]">
          {config.workedExample.takeaway}
        </p>
      </section>

      {/* State-Specific Local Planning & Building Code Guide (Top 10 Indexed States) */}
      {stateData && localGuide && (
        <section className="mt-10 border border-[#E5E1D8] bg-white p-6 sm:p-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
            {stateData.name} Local Cost &amp; Code Guide ({SITE_CONFIG.pricingYear})
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#102A43]">
            {localGuide.headline}
          </h2>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="border border-[#EDEAE3] bg-[#FAF9F6] p-5">
              <h3 className="font-serif text-base font-bold text-[#102A43]">
                Weather, Climate &amp; Building Codes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">
                {localGuide.weatherAndCode}
              </p>
            </div>
            <div className="border border-[#EDEAE3] bg-[#FAF9F6] p-5">
              <h3 className="font-serif text-base font-bold text-[#102A43]">
                Permits &amp; Contractor Licensing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">
                {localGuide.permitAndLicensing}
              </p>
            </div>
            <div className="border border-[#EDEAE3] bg-[#FAF9F6] p-5">
              <h3 className="font-serif text-base font-bold text-[#102A43]">
                Most Popular Materials in {stateData.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">
                {localGuide.popularMaterials}
              </p>
            </div>
            <div className="border border-[#EDEAE3] bg-[#FAF9F6] p-5">
              <h3 className="font-serif text-base font-bold text-[#102A43]">
                Best Season to Book in {stateData.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334E68]">
                {localGuide.seasonalTiming}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-serif text-base font-bold text-[#102A43]">
              Major {stateData.name} Metro Cost Differences
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {localGuide.majorMetros.map((m) => (
                <div key={m.metro} className="border border-[#EDEAE3] bg-white p-4">
                  <div className="text-sm font-bold text-[#102A43]">{m.metro}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#486581]">{m.costNote}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[#EDEAE3] pt-5">
            <h3 className="font-serif text-base font-bold text-[#102A43]">
              {stateData.name} Homeowner Hiring Checklist
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#334E68]">
              {localGuide.localTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <AdSlot position="pre-faq" />

      {/* Practical FAQs (includes State-Specific FAQs on top-10 state pages) */}
      <section className="mt-10 border border-[#E5E1D8] bg-white p-6 sm:p-8">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
          Homeowner Q&amp;A
        </span>
        <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#102A43]">
          Frequently Asked Questions — {config.shortTitle}
          {stateData ? ` in ${stateData.name}` : ""} (2027)
        </h2>
        <div className="mt-5 divide-y divide-[#EDEAE3]">
          {displayFaqs.map((faq) => (
            <details key={faq.question} className="group py-4" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#102A43] sm:text-base">
                {faq.question}
                <span className="shrink-0 text-lg text-[#627D98] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334E68]">{faq.answer}</p>
            </details>
          ))}
        </div>

        {/* Planning Disclaimer */}
        <div className="mt-6 flex items-start gap-3 border-l-2 border-[#102A43] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#486581]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#102A43]" />
          <p>
            <strong className="font-semibold text-[#102A43]">
              2027 Planning Estimate Disclaimer:
            </strong>{" "}
            Figures on {SITE_CONFIG.domain} are 2027 US planning estimates derived from national
            material pricing and regional labor multipliers. Actual bids vary by site access,
            structural condition, permits, and local contractor demand. Always collect at least{" "}
            <strong className="text-[#102A43]">three written, itemized quotes</strong> from
            licensed and insured local contractors.
          </p>
        </div>
      </section>

      {/* Browse by US State (Phase 2 Programmatic SEO Internal Links) */}
      {SITE_CONFIG.enableStatePages && !stateData && (
        <section className="mt-10 rounded-xs border border-[#E2DDD5] bg-white p-6">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#111827]">
            Browse 2027 {config.shortTitle} Costs by US State
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-6">
            {US_STATES.slice(0, 18).map((st) => (
              <Link
                key={st.slug}
                href={`/${config.slug}/${st.slug}/`}
                className="rounded-xs border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#111827] hover:bg-white hover:text-[#C84B17]"
              >
                {st.name} ({st.multiplier.toFixed(2)}×)
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related 2027 Homeowner Guides (Calculator -> Blog Internal Linking) */}
      {relatedGuides.length > 0 && (
        <section className="mt-10 border border-[#E5E1D8] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
                In-Depth Cost Guides
              </span>
              <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight text-[#102A43]">
                Related 2027 {config.shortTitle} Guides
              </h2>
            </div>
            <Link
              href="/blog/"
              className="text-xs font-bold uppercase tracking-[0.08em] text-[#1B5E4A] hover:underline"
            >
              View All {SEED_BLOG_POSTS.length} Guides →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}/`}
                className="group flex flex-col justify-between border border-[#EDEAE3] bg-[#FAF9F6] p-4 transition-colors hover:border-[#102A43] hover:bg-white"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
                    {guide.category} · {guide.readTime}
                  </span>
                  <h3 className="mt-1 font-serif text-base font-semibold text-[#102A43] group-hover:text-[#C84B17]">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#486581]">
                    {guide.excerpt}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1B5E4A]">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Embeddable Widget Snippet for Backlinks (National Calculator Pages) */}
      {!stateData && (
        <EmbedCalculatorBox slug={config.slug} shortTitle={config.shortTitle} />
      )}

      {/* Related Calculators */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-xl font-semibold tracking-tight text-[#102A43]">
            Related 2027 US Cost Calculators
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group flex flex-col justify-between border border-[#E5E1D8] bg-white p-4 transition-colors hover:border-[#102A43]"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-base font-semibold text-[#102A43] group-hover:text-[#1B5E4A]">
                    {item.shortTitle} Cost Calculator
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#486581] tabular-nums">
                    {item.typicalTotalSummary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#102A43] group-hover:text-[#1B5E4A]">
                  Open Ledger
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
