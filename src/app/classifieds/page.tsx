import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ClassifiedsBoard } from "@/components/ClassifiedsBoard";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "US Home Services & Remodeling Classifieds (2027)",
  description:
    "Browse local US contractor ads, homeowner project job posts, and surplus building materials across all 50 states on Arenzovia Classifieds.",
  alternates: { canonical: `${SITE_CONFIG.url}/classifieds/` },
};

export default function ClassifiedsPage() {
  return (
    <div className="w-full px-6 pb-16 pt-6 lg:px-12 xl:px-16">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#627D98]">
        <Link href="/" className="hover:text-[#102A43] hover:underline">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#9FB3C8]" />
        <span className="font-semibold text-[#102A43]">Local Classifieds</span>
      </nav>

      <header className="mb-6 border-b border-[#E5E1D8] pb-5">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
          Arenzovia Local Marketplace · 50 US States
        </span>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#102A43] sm:text-4xl">
          US Home Repair, Contractor &amp; Materials Classifieds
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#334E68]">
          Connect with local licensed contractors, browse homeowner project posts with attached
          2027 cost estimates, or find surplus building materials in your US state.
        </p>
      </header>

      <ClassifiedsBoard />
    </div>
  );
}
