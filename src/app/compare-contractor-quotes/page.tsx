import type { Metadata } from "next";
import Link from "next/link";
import { QuoteComparator } from "@/components/QuoteComparator";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Compare 3 Contractor Quotes Tool (Free 2027 US Bid Checker)",
  description:
    "Compare up to three home repair or remodeling contractor quotes side-by-side. Automatically spot hidden permit/disposal exclusions, high deposit red flags, and true adjusted cost.",
  alternates: { canonical: `${SITE_CONFIG.url}/compare-contractor-quotes/` },
};

export default function CompareQuotesPage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Compare 3 Contractor Quotes Tool (2027 US Bid Checker)",
    url: `${SITE_CONFIG.url}/compare-contractor-quotes/`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  };

  return (
    <div className="w-full px-6 pb-20 pt-8 lg:px-12 xl:px-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6B7280]">
        <Link href="/" className="hover:text-[#111827] hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">Compare 3 Contractor Quotes</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
          Free 2027 Homeowner Tool
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
          Compare 3 Contractor Quotes Side-by-Side
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          The lowest bid is often missing permits, tear-off disposal, or itemized materials. Enter
          your three contractor quotes below to calculate the true apples-to-apples cost and spot
          contract red flags before you sign.
        </p>
      </header>

      <QuoteComparator />

      <section className="mt-12 rounded-xs border border-[#E2DDD5] bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#111827]">
          Need a Deeper Bid Checklist?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          Read our full 2027 homeowner guide on{" "}
          <Link
            href="/blog/how-to-compare-3-contractor-quotes-without-getting-overcharged/"
            className="font-semibold text-[#1B5E4A] underline"
          >
            How to Compare 3 Contractor Quotes Without Getting Overcharged
          </Link>{" "}
          or check your local state rates using our{" "}
          <Link href="/" className="font-semibold text-[#1B5E4A] underline">
            15 US Home Cost Calculators
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
