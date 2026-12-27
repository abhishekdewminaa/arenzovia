"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStateBySlug } from "@/data/states";
import {
  loadClassifieds,
  loadReports,
  resolveReport,
  toggleClassifiedFeatured,
  toggleClassifiedVerified,
  updateClassifiedStatus,
} from "@/lib/classifieds-store";
import { formatCurrency } from "@/lib/pricing";
import { ClassifiedListing, ListingReport } from "@/types/classifieds";

export function ModerationQueue() {
  const [listings, setListings] = useState<ClassifiedListing[]>([]);
  const [reports, setReports] = useState<ListingReport[]>([]);

  useEffect(() => {
    setListings(loadClassifieds());
    setReports(loadReports());
  }, []);

  const pending = listings.filter((l) => l.status === "pending");
  const approved = listings.filter((l) => l.status === "approved");
  const openReports = reports.filter((r) => !r.resolved);

  return (
    <div className="space-y-8">
      {/* Flagged / Reported Listings */}
      {openReports.length > 0 && (
        <section className="rounded-xs border border-[#B91C1C] bg-white p-6">
          <h2 className="border-b border-[#EAE6DD] pb-3 font-display text-xl font-bold text-[#B91C1C]">
            Flagged / Reported Listings ({openReports.length})
          </h2>
          <div className="mt-3 divide-y divide-[#EAE6DD]">
            {openReports.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
              >
                <div>
                  <strong className="text-[#111827]">{rep.listingTitle}</strong>
                  <span className="block text-[#B91C1C]">
                    Reason: {rep.reason} {rep.note ? `— "${rep.note}"` : ""}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setListings(updateClassifiedStatus(rep.listingId, "rejected"));
                      setReports(resolveReport(rep.id));
                    }}
                    className="rounded-xs bg-[#B91C1C] px-3 py-1.5 font-bold text-white"
                  >
                    Unpublish Ad
                  </button>
                  <button
                    type="button"
                    onClick={() => setReports(resolveReport(rep.id))}
                    className="rounded-xs border border-[#D8D3C8] px-3 py-1.5 font-semibold text-[#4B5563]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pending Queue */}
      <section className="rounded-xs border border-[#E2DDD5] bg-white p-6">
        <div className="flex items-center justify-between border-b border-[#EAE6DD] pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
              AdSense &amp; Anti-Spam Gate
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-[#111827]">
              Pending Moderation ({pending.length})
            </h2>
          </div>
          <Link href="/classifieds/" className="text-xs font-bold text-[#111827] underline">
            View Live Board
          </Link>
        </div>

        {pending.length === 0 ? (
          <p className="mt-4 text-sm text-[#6B7280]">
            No pending classified ads right now. New submissions from{" "}
            <Link href="/classifieds/post/" className="font-semibold text-[#111827] underline">
              /classifieds/post/
            </Link>{" "}
            appear here for one-click approval.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#EAE6DD]">
            {pending.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    {item.adType.replace("_", " ")} · {item.city},{" "}
                    {getStateBySlug(item.stateSlug)?.abbr} · {formatCurrency(item.priceMin)}–
                    {formatCurrency(item.priceMax)}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">{item.description}</p>
                  <span className="mt-1 block text-[11px] text-[#6B7280]">
                    Contact: {item.contactName} ({item.contactEmail})
                    {item.licenseNumber ? ` · License: ${item.licenseNumber}` : ""}
                    {item.licenseDocUrl ? " · COI/License Doc Attached" : ""}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setListings(updateClassifiedStatus(item.id, "approved"))}
                    className="rounded-xs bg-[#1B5E4A] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => setListings(updateClassifiedStatus(item.id, "rejected"))}
                    className="rounded-xs border border-[#D8D3C8] bg-white px-3 py-2 text-xs font-bold text-[#B91C1C]"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Approved Listings Manager */}
      <section className="rounded-xs border border-[#E2DDD5] bg-white p-6">
        <h2 className="border-b border-[#EAE6DD] pb-3 font-display text-xl font-bold text-[#111827]">
          Live Approved Classifieds ({approved.length})
        </h2>
        <div className="mt-3 divide-y divide-[#EAE6DD]">
          {approved.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
            >
              <div>
                <span className="font-bold text-[#111827]">{item.title}</span>
                <span className="ml-2 text-[#6B7280]">
                  ({item.city}, {getStateBySlug(item.stateSlug)?.abbr})
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setListings(toggleClassifiedVerified(item.id))}
                  className={`rounded-xs border px-2.5 py-1 text-[11px] font-bold ${
                    item.isVerifiedPro
                      ? "border-[#1B5E4A] bg-[#1B5E4A] text-white"
                      : "border-[#D8D3C8] bg-white text-[#4B5563]"
                  }`}
                >
                  {item.isVerifiedPro ? "License Verified" : "Verify License"}
                </button>
                <button
                  type="button"
                  onClick={() => setListings(toggleClassifiedFeatured(item.id))}
                  className={`rounded-xs border px-2.5 py-1 text-[11px] font-bold ${
                    item.isFeatured
                      ? "border-[#C84B17] bg-[#C84B17] text-white"
                      : "border-[#D8D3C8] bg-white text-[#4B5563]"
                  }`}
                >
                  {item.isFeatured ? "Featured" : "Make Featured"}
                </button>
                <button
                  type="button"
                  onClick={() => setListings(updateClassifiedStatus(item.id, "rejected"))}
                  className="rounded-xs border border-[#E2DDD5] px-2.5 py-1 text-[11px] font-semibold text-[#6B7280] hover:text-[#B91C1C]"
                >
                  Unpublish
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
