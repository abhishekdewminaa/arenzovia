import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contractor & Seller Upgrade Plans — Featured Classifieds",
  description:
    "Promote your local US contracting services or surplus building materials on Arenzovia with Featured Placement and Verified Pro status.",
  alternates: { canonical: `${SITE_CONFIG.url}/classifieds/pricing/` },
};

const STRIPE_FEATURED = process.env.NEXT_PUBLIC_STRIPE_FEATURED_LINK || "";
const STRIPE_VERIFIED = process.env.NEXT_PUBLIC_STRIPE_VERIFIED_LINK || "";
const STRIPE_BUNDLE = process.env.NEXT_PUBLIC_STRIPE_BUNDLE_LINK || "";

const PLANS = [
  {
    name: "Standard Listing",
    price: "$0",
    cadence: "45 days",
    description: "Free local classified ad for homeowners, contractors, and surplus materials.",
    features: [
      "Listed in your US state & category",
      "Up to 4 product or project photos",
      "Direct buyer & homeowner inquiries",
      "Automatic 45-day active window",
    ],
    ctaLabel: "Post Free Ad",
    href: "/classifieds/post/",
    external: false,
    highlight: false,
  },
  {
    name: "Featured Placement",
    price: "$29",
    cadence: "per month",
    description: "Pin your ad to the top of your US state and show beneath matching calculators.",
    features: [
      "Pinned above standard listings in your state",
      "Displayed beneath matching 2027 cost calculators",
      "Priority moderation review (under 12 hours)",
      "Cancel anytime — no lead-fee markups",
    ],
    ctaLabel: STRIPE_FEATURED ? "Upgrade via Stripe" : "Request Featured Ad",
    href: STRIPE_FEATURED || "/classifieds/post/",
    external: Boolean(STRIPE_FEATURED),
    highlight: true,
  },
  {
    name: "Pro Bundle (Featured + Verified)",
    price: "$49",
    cadence: "per month",
    description: "Maximum local trust for licensed US builders, roofers, and remodelers.",
    features: [
      "Everything in Featured Placement",
      "Manual state license & insurance verification",
      "Licensed Pro trust label on all your ads",
      "Includes free embeddable calculator widget",
    ],
    ctaLabel: STRIPE_BUNDLE ? "Subscribe via Stripe" : "Apply for Pro Bundle",
    href: STRIPE_BUNDLE || STRIPE_VERIFIED || "/classifieds/post/",
    external: Boolean(STRIPE_BUNDLE || STRIPE_VERIFIED),
    highlight: false,
  },
];

export default function ClassifiedsPricingPage() {
  return (
    <div className="w-full px-6 pb-20 pt-8 lg:px-12 xl:px-16">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6B7280]">
        <Link href="/" className="hover:text-[#111827] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/classifieds/" className="hover:text-[#111827] hover:underline">
          Local Classifieds
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">Upgrade Plans</span>
      </nav>

      <header className="max-w-3xl border-b border-[#E2DDD5] pb-8">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C84B17]">
          Arenzovia Local Marketplace · 2027
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
          Contractor &amp; Seller Upgrade Plans
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          Reach US homeowners at the exact moment they calculate their 2027 project budget. Flat
          monthly pricing with zero per-lead bidding wars.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col justify-between rounded-xs border p-8 ${
              plan.highlight
                ? "border-[#111827] border-t-[3px] border-t-[#C84B17] bg-[#111827] text-white"
                : "border-[#E2DDD5] bg-white text-[#111827]"
            }`}
          >
            <div>
              <h2 className="font-display text-xl font-bold">{plan.name}</h2>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold tabular-nums">
                  {plan.price}
                </span>
                <span className={`text-xs ${plan.highlight ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
                  / {plan.cadence}
                </span>
              </div>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  plan.highlight ? "text-[#D1D5DB]" : "text-[#4B5563]"
                }`}
              >
                {plan.description}
              </p>

              <ul
                className={`mt-6 space-y-3 border-t pt-6 text-sm ${
                  plan.highlight
                    ? "border-white/15 text-[#E5E7EB]"
                    : "border-[#EAE6DD] text-[#374151]"
                }`}
              >
                {plan.features.map((feat) => (
                  <li key={feat}>— {feat}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              {plan.external ? (
                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center rounded-xs px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                    plan.highlight
                      ? "bg-[#C84B17] text-white hover:bg-[#A93D10]"
                      : "bg-[#111827] text-white hover:bg-[#C84B17]"
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              ) : (
                <Link
                  href={plan.href}
                  className={`inline-flex w-full items-center justify-center rounded-xs px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                    plan.highlight
                      ? "bg-[#C84B17] text-white hover:bg-[#A93D10]"
                      : "bg-[#111827] text-white hover:bg-[#C84B17]"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
