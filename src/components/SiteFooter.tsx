import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 w-full border-t border-[#E5E1D8] bg-[#F3F1EC]">
      <div className="w-full px-6 py-12 lg:px-12 xl:px-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <span className="font-display text-2xl font-extrabold tracking-tight text-[#0F2537]">
                {SITE_CONFIG.name.toUpperCase()}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#627D98]">
                2027 US Home Repair &amp; Remodeling Cost Index
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#334E68]">
              An independent US homeowner reference providing transparent, itemized project
              estimates across 15 major home repairs and remodels — plus a local classifieds
              marketplace.
            </p>
            <p className="mt-4 border-l-2 border-[#D95D24] pl-3 text-xs leading-relaxed text-[#486581]">
              <strong className="font-semibold text-[#0F2537]">Planning Standard:</strong> All
              figures are 2027 US budgeting estimates. Always obtain at least three written,
              itemized quotes from licensed and insured local contractors.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F2537]">
              Most Referenced Calculators
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#334E68]">
              <li>
                <Link
                  href="/roof-replacement-cost-calculator/"
                  className="hover:text-[#D95D24] hover:underline"
                >
                  Roof Replacement Cost Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/fence-installation-cost-calculator/"
                  className="hover:text-[#D95D24] hover:underline"
                >
                  Fence Installation Cost Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/hvac-replacement-cost-calculator/"
                  className="hover:text-[#D95D24] hover:underline"
                >
                  HVAC &amp; AC Replacement Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/kitchen-remodel-cost-calculator/"
                  className="hover:text-[#D95D24] hover:underline"
                >
                  Kitchen Remodel Cost Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/interior-painting-cost-calculator/"
                  className="hover:text-[#D95D24] hover:underline"
                >
                  Interior House Painting Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/compare-contractor-quotes/"
                  className="hover:text-[#D95D24] hover:underline"
                >
                  Compare 3 Contractor Quotes Tool
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F2537]">
              Marketplace &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#334E68]">
              <li>
                <Link href="/about/" className="hover:text-[#D95D24] hover:underline">
                  About Us &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/classifieds/" className="hover:text-[#D95D24] hover:underline">
                  Local Classifieds Board
                </Link>
              </li>
              <li>
                <Link href="/classifieds/post/" className="hover:text-[#D95D24] hover:underline">
                  Post a Classified Ad
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#D95D24] hover:underline">
                  2027 Cost Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/disclaimer/" className="hover:text-[#D95D24] hover:underline">
                  Estimate Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#D95D24] hover:underline">
                  Contact Editorial Team
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-[#D95D24] hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-[#D95D24] hover:underline">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#DEDAD0] pt-6 text-xs text-[#627D98] sm:flex-row">
          <p>
            © {SITE_CONFIG.pricingYear} {SITE_CONFIG.name} ({SITE_CONFIG.domain}). All rights
            reserved.
          </p>
          <p>
            Editorial Contact:{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#0F2537] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>{" "}
            · Updated {SITE_CONFIG.lastUpdatedDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
