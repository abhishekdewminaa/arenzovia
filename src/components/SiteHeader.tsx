import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2DDD5] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between px-6 py-4 lg:px-12 xl:px-16">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-xl font-extrabold tracking-tight text-[#111827] leading-none">
            {SITE_CONFIG.name.toUpperCase()}
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
            US Home Cost Index · {SITE_CONFIG.pricingYear}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <Link
            href="/#calculators"
            className="text-sm font-semibold text-[#374151] transition-colors hover:text-[#111827]"
          >
            All Calculators
          </Link>
          <Link
            href="/roof-replacement-cost-calculator/"
            className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
          >
            Roofing
          </Link>
          <Link
            href="/kitchen-remodel-cost-calculator/"
            className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
          >
            Kitchen
          </Link>
          <Link
            href="/classifieds/"
            className="text-sm font-semibold text-[#111827] transition-colors hover:text-[#C84B17]"
          >
            Classifieds
          </Link>
          <Link
            href="/blog/"
            className="text-sm font-semibold text-[#111827] transition-colors hover:text-[#C84B17]"
          >
            Blog
          </Link>
          <Link
            href="/about/"
            className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
          >
            Methodology
          </Link>
          <Link
            href="/classifieds/post/"
            className="rounded-xs bg-[#C84B17] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
          >
            Post Free Ad
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/classifieds/"
            className="rounded-xs border border-[#D1CBC0] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827]"
          >
            Classifieds
          </Link>
          <Link
            href="/#calculators"
            className="rounded-xs bg-[#111827] px-3 py-1.5 text-xs font-semibold text-white"
          >
            Calculators
          </Link>
        </div>
      </div>
    </header>
  );
}
