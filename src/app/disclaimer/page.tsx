import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Estimate Disclaimer",
  description: `Important 2027 cost-estimation disclaimer for ${SITE_CONFIG.name} (${SITE_CONFIG.domain}) home repair and remodeling calculators.`,
  alternates: { canonical: `${SITE_CONFIG.url}/disclaimer/` },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="border border-[#E5E1D8] border-t-2 border-t-[#102A43] bg-white p-6 sm:p-10">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B45309]">
          <AlertTriangle className="h-3.5 w-3.5" />
          Important Budgeting Notice
        </div>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#102A43] sm:text-4xl">
          2027 Estimate Disclaimer
        </h1>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#334E68]">
          <p>
            All cost ranges, unit prices, regional multipliers, timelines, and DIY savings figures
            published on <strong className="text-[#102A43]">{SITE_CONFIG.domain}</strong> are{" "}
            <strong className="text-[#102A43]">2027 US planning estimates</strong> intended to help
            homeowners research typical project budgets.
          </p>
          <p>
            Real-world home improvement bids can differ substantially from national or regional
            averages due to:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Hidden structural, moisture, electrical, or plumbing issues uncovered during demo.</li>
            <li>Local municipal permit fees, HOA architectural rules, and state energy codes.</li>
            <li>Material supply fluctuations, specialty brand selections, and delivery surcharges.</li>
            <li>Site access, roof pitch, multi-story scaffolding, or seasonal contractor backlogs.</li>
          </ul>
          <p className="border-l-2 border-[#D4A039] bg-[#FAF9F6] p-4 font-medium text-[#102A43]">
            <strong>Best Practice:</strong> Always obtain at least{" "}
            <strong>three (3) written, itemized quotes</strong> from licensed, bonded, and insured
            local contractors, verify active state licenses, and maintain a{" "}
            <strong>10%–25% contingency reserve</strong> before signing any remodeling contract.
          </p>
        </div>
      </article>
    </div>
  );
}
