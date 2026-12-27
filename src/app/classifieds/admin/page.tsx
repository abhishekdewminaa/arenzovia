import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ModerationQueue } from "@/components/ModerationQueue";

export const metadata: Metadata = {
  title: "Classifieds Moderation Queue",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ClassifiedsAdminPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#627D98]">
        <Link href="/" className="hover:text-[#102A43] hover:underline">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#9FB3C8]" />
        <Link href="/classifieds/" className="hover:text-[#102A43] hover:underline">
          Local Classifieds
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#9FB3C8]" />
        <span className="font-semibold text-[#102A43]">Moderation Queue</span>
      </nav>

      <header className="mb-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B45309]">
          Editorial &amp; AdSense Safety Controls
        </span>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#102A43]">
          Classifieds Moderation Queue
        </h1>
        <p className="mt-1.5 text-sm text-[#334E68]">
          Approve, reject, or promote pending local classified listings before they appear on the
          public marketplace.
        </p>
      </header>

      <ModerationQueue />
    </div>
  );
}
