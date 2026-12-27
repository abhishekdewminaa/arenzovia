"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getStateBySlug } from "@/data/states";
import { loadClassifieds } from "@/lib/classifieds-store";
import { formatCurrency } from "@/lib/pricing";
import { ClassifiedListing } from "@/types/classifieds";

interface LocalClassifiedsStripProps {
  categorySlug: string;
  categoryTitle: string;
}

export function LocalClassifiedsStrip({
  categorySlug,
  categoryTitle,
}: LocalClassifiedsStripProps) {
  const [listings, setListings] = useState<ClassifiedListing[]>([]);

  useEffect(() => {
    setListings(loadClassifieds());
  }, []);

  const matching = useMemo(() => {
    const approved = listings.filter((l) => l.status === "approved");
    const exact = approved.filter((l) => l.categorySlug === categorySlug);
    const pool = exact.length > 0 ? exact : approved.filter((l) => l.isFeatured);
    return pool
      .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
      .slice(0, 3);
  }, [listings, categorySlug]);

  return (
    <section className="mt-8 rounded-xs border border-[#E2DDD5] bg-[#F3F1EC] p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DEDAD0] pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
            Local Marketplace · Independent Third-Party Listings
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-[#111827]">
            Local {categoryTitle} Contractors &amp; Job Posts
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={`/classifieds/post/?category=${categorySlug}&type=job_request`}
            className="rounded-xs bg-[#C84B17] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
          >
            Post Free Ad
          </Link>
          <Link
            href="/classifieds/"
            className="text-xs font-bold uppercase tracking-wider text-[#111827] underline underline-offset-4 hover:text-[#C84B17]"
          >
            Browse All
          </Link>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {matching.map((item) => (
          <Link
            key={item.id}
            href="/classifieds/"
            className="group flex flex-col justify-between rounded-xs border border-[#E2DDD5] bg-white p-5 transition-colors hover:border-[#111827]"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                {item.adType === "contractor_service"
                  ? "Local Contractor"
                  : item.adType === "job_request"
                  ? "Homeowner Job"
                  : "Surplus Materials"}
              </span>
              <h3 className="mt-2 line-clamp-2 font-display text-base font-bold leading-snug text-[#111827] group-hover:text-[#C84B17]">
                {item.title}
              </h3>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#EAE6DD] pt-3 text-xs">
              <span className="font-medium text-[#4B5563]">
                {item.city}, {getStateBySlug(item.stateSlug)?.abbr}
              </span>
              <span className="font-bold text-[#111827] tabular-nums">
                {formatCurrency(item.priceMin)}–{formatCurrency(item.priceMax)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
