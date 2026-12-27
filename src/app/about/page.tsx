import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { REGION_TIERS } from "@/data/states";

export const metadata: Metadata = {
  title: "About Us & Pricing Methodology",
  description:
    "Learn how Arenzovia builds independent 2027 US home repair and remodeling cost calculators with regional labor multipliers and transparent formulas.",
  alternates: { canonical: `${SITE_CONFIG.url}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="border border-[#E5E1D8] border-t-2 border-t-[#102A43] bg-white p-6 sm:p-10">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
          About {SITE_CONFIG.name} · Editorial Standards
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#102A43] sm:text-4xl">
          Transparent 2027 US Home Cost Planning — Without the Sales Pitch
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#334E68] sm:text-base">
          <strong className="font-semibold text-[#102A43]">
            {SITE_CONFIG.name} ({SITE_CONFIG.domain})
          </strong>{" "}
          was built to solve a common frustration for US homeowners: searching for the cost of a
          roof, fence, HVAC unit, or kitchen remodel only to hit lead-generation forms that hide
          real numbers behind phone calls.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#334E68] sm:text-base">
          Every calculator on {SITE_CONFIG.domain} provides immediate, itemized 2027 US planning
          ranges—showing exact unit math, material-to-labor splits, optional add-ons, DIY vs. Pro
          comparisons, and a built-in contingency reserve so you can budget confidently before
          requesting contractor bids.
        </p>

        <h2 className="mt-8 border-t border-[#E5E1D8] pt-6 font-serif text-2xl font-semibold text-[#102A43]">
          Our 2027 Pricing Methodology
        </h2>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#334E68]">
          <li>
            <strong className="text-[#102A43]">National Baseline Ranges:</strong> Material and
            installed labor ranges reflect 2027 US retail supply pricing, trade labor averages, and
            typical permit/disposal costs.
          </li>
          <li>
            <strong className="text-[#102A43]">Regional Labor Multipliers:</strong> Construction
            costs vary widely across the United States. Every tool applies five regional multipliers
            ranging from <strong className="tabular-nums text-[#102A43]">0.80×</strong> (Rural US)
            to <strong className="tabular-nums text-[#102A43]">1.30×</strong> (High-Cost Coastal /
            Northeast).
          </li>
          <li>
            <strong className="text-[#102A43]">Contingency Transparency:</strong> Real home projects
            uncover surprises (soft roof decking, subfloor rot, outdated wiring). Our ledgers
            separate project subtotal from optional 10%–20% contingency reserves so the math stays
            exact.
          </li>
        </ul>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#102A43] text-[11px] font-bold uppercase tracking-wider text-[#486581]">
                <th className="py-2.5 pr-3">US Market Tier</th>
                <th className="px-3 py-2.5">Example Metros / States</th>
                <th className="py-2.5 pl-3 text-right">Multiplier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDEAE3]">
              {REGION_TIERS.map((tier) => (
                <tr key={tier.id}>
                  <td className="py-2.5 pr-3 font-semibold text-[#102A43]">{tier.label}</td>
                  <td className="px-3 py-2.5 text-[#486581]">{tier.examples}</td>
                  <td className="py-2.5 pl-3 text-right font-bold text-[#1B5E4A] tabular-nums">
                    {tier.multiplier.toFixed(2)}×
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-8 border-t border-[#E5E1D8] pt-6 font-serif text-2xl font-semibold text-[#102A43]">
          Editorial Independence
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#334E68]">
          {SITE_CONFIG.name} does not sell contractor leads or inflate estimates to match sponsor
          pricing. Our site is supported by non-intrusive display advertising so our calculators
          remain free for every homeowner. Have a pricing update or calculator request?{" "}
          <Link href="/contact/" className="font-semibold text-[#1B5E4A] hover:underline">
            Contact our editorial team
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
