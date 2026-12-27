"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { US_STATES, getStateBySlug } from "@/data/states";
import {
  incrementListingView,
  loadBookmarks,
  loadClassifieds,
  saveInquiry,
  submitListingReport,
  subscribeJobAlert,
  toggleBookmark,
} from "@/lib/classifieds-store";
import { formatCurrency } from "@/lib/pricing";
import { ClassifiedAdType, ClassifiedListing } from "@/types/classifieds";

interface ClassifiedsBoardProps {
  initialStateSlug?: string;
}

const AD_TYPE_TABS: { id: "all" | "saved" | ClassifiedAdType; label: string }[] = [
  { id: "all", label: "All Classifieds" },
  { id: "contractor_service", label: "Local Contractors" },
  { id: "job_request", label: "Homeowner Job Posts" },
  { id: "materials", label: "Surplus Materials" },
  { id: "saved", label: "Saved" },
];

type SortOption = "featured" | "newest" | "price_asc" | "price_desc";

const AFFILIATE_PARTNERS = [
  {
    name: "The Home Depot",
    note: "Building materials, roofing, flooring & lumber pickup nationwide",
    href: "https://www.homedepot.com/",
  },
  {
    name: "Lowe's Home Improvement",
    note: "Appliances, fencing, cabinetry & contractor pro supply",
    href: "https://www.lowes.com/",
  },
  {
    name: "Floor & Decor",
    note: "Wholesale-priced LVP, porcelain tile & engineered hardwood",
    href: "https://www.flooranddecor.com/",
  },
  {
    name: "Sunbelt Tool Rentals",
    note: "Post-hole augers, floor sanders, scaffolding & DIY equipment",
    href: "https://www.sunbeltrentals.com/",
  },
];

function matchesZipRadius(listingZip: string | undefined, targetZip: string, radius: number): boolean {
  const cleanTarget = targetZip.replace(/\D/g, "");
  if (cleanTarget.length < 3) return true;
  if (!listingZip) return false;
  const cleanListing = listingZip.replace(/\D/g, "");
  // US 3-digit ZIP prefix covers ~25-50mi metro zones; 2-digit covers ~100mi regional zones
  if (radius <= 50) return cleanListing.slice(0, 3) === cleanTarget.slice(0, 3);
  return cleanListing.slice(0, 2) === cleanTarget.slice(0, 2);
}

export function adTypeMeta(type: ClassifiedAdType) {
  switch (type) {
    case "contractor_service":
      return { label: "Contractor Service", badgeClass: "text-[#111827]" };
    case "job_request":
      return { label: "Homeowner Job Request", badgeClass: "text-[#111827]" };
    case "materials":
      return { label: "Surplus Materials", badgeClass: "text-[#C84B17]" };
  }
}

export function ClassifiedsBoard({ initialStateSlug = "all" }: ClassifiedsBoardProps) {
  const [listings, setListings] = useState<ClassifiedListing[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [adType, setAdType] = useState<"all" | "saved" | ClassifiedAdType>("all");
  const [categorySlug, setCategorySlug] = useState<string>("all");
  const [stateSlug, setStateSlug] = useState<string>(initialStateSlug);
  const [zipFilter, setZipFilter] = useState<string>("");
  const [radiusMiles, setRadiusMiles] = useState<number>(50);
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState<string>("");

  // Active Modal state
  const [activeListing, setActiveListing] = useState<ClassifiedListing | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  // Inquiry state
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [message, setMessage] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  // Report Scam state
  const [showReportBox, setShowReportBox] = useState(false);
  const [reportReason, setReportReason] = useState("Suspected spam or scam");
  const [reportNote, setReportNote] = useState("");
  const [reportSent, setReportSent] = useState(false);

  // Job Alert Subscription state
  const [alertEmail, setAlertEmail] = useState("");
  const [alertSubscribed, setAlertSubscribed] = useState(false);

  useEffect(() => {
    const loaded = loadClassifieds();
    setListings(loaded);
    setBookmarks(loadBookmarks());

    // Deep-link ?ad=<id> opens the shared listing directly
    if (typeof window !== "undefined") {
      const adParam = new URLSearchParams(window.location.search).get("ad");
      if (adParam) {
        const found = loaded.find((l) => l.id === adParam && l.status === "approved");
        if (found) {
          setActiveListing(found);
          setActivePhotoIdx(0);
        }
      }
    }
  }, []);

  const approvedListings = useMemo(() => {
    const q = query.trim().toLowerCase();
    const maxP = Number(maxPrice) || 0;
    const list = listings
      .filter((item) => item.status === "approved")
      .filter((item) => {
        if (adType === "saved") return bookmarks.includes(item.id);
        return adType === "all" || item.adType === adType;
      })
      .filter((item) => categorySlug === "all" || item.categorySlug === categorySlug)
      .filter((item) => stateSlug === "all" || item.stateSlug === stateSlug)
      .filter((item) => !zipFilter.trim() || matchesZipRadius(item.zipCode, zipFilter, radiusMiles))
      .filter((item) => maxP <= 0 || item.priceMin <= maxP)
      .filter((item) => {
        if (!q) return true;
        const st = getStateBySlug(item.stateSlug)?.name.toLowerCase() ?? "";
        const cat = getCalculatorBySlug(item.categorySlug)?.shortTitle.toLowerCase() ?? "";
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          st.includes(q) ||
          cat.includes(q)
        );
      });

    return [...list].sort((a, b) => {
      if (sortBy === "price_asc") return a.priceMin - b.priceMin;
      if (sortBy === "price_desc") return b.priceMax - a.priceMax;
      if (sortBy === "newest") return b.createdAt.localeCompare(a.createdAt);
      return Number(b.isFeatured) - Number(a.isFeatured) || b.createdAt.localeCompare(a.createdAt);
    });
  }, [listings, bookmarks, adType, categorySlug, stateSlug, zipFilter, radiusMiles, maxPrice, sortBy, query]);

  const pendingCount = useMemo(
    () => listings.filter((item) => item.status === "pending").length,
    [listings]
  );

  function openListing(item: ClassifiedListing) {
    incrementListingView(item.id);
    setListings(loadClassifieds());
    setActiveListing(item);
    setActivePhotoIdx(0);
    setInquirySent(false);
    setShowReportBox(false);
    setReportSent(false);
    setShareCopied(false);
    setMessage(
      item.adType === "job_request"
        ? `Hi ${item.contactName}, we are licensed in ${item.city} and can provide a written itemized quote for your project.`
        : `Hi ${item.contactName}, I saw your listing on Arenzovia and would like to request availability and a written estimate.`
    );
  }

  function handleBookmark(id: string) {
    setBookmarks(toggleBookmark(id));
  }

  function handleCopyShareLink(id: string) {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/classifieds/?ad=${encodeURIComponent(id)}`;
    navigator.clipboard?.writeText(url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  }

  function handleSendInquiry(e: React.FormEvent) {
    e.preventDefault();
    if (!activeListing || !senderName.trim() || !senderEmail.trim()) return;
    saveInquiry(
      {
        listingId: activeListing.id,
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        senderPhone: senderPhone.trim() || undefined,
        message: message.trim(),
      },
      activeListing.contactEmail,
      activeListing.title
    );
    setListings(loadClassifieds());
    setInquirySent(true);
    setSenderName("");
    setSenderEmail("");
    setSenderPhone("");
  }

  function handleReportSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeListing) return;
    submitListingReport(activeListing.id, activeListing.title, reportReason, reportNote.trim());
    setReportSent(true);
    setReportNote("");
  }

  function handleSubscribeAlerts(e: React.FormEvent) {
    e.preventDefault();
    if (!alertEmail.trim()) return;
    subscribeJobAlert(
      alertEmail,
      categorySlug === "all" ? "roof-replacement-cost-calculator" : categorySlug,
      stateSlug === "all" ? "texas" : stateSlug
    );
    setAlertSubscribed(true);
    setAlertEmail("");
  }

  return (
    <div>
      {/* Marketplace Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#E2DDD5] border-l-2 border-l-[#111827] bg-white px-5 py-4 text-sm text-[#4B5563]">
        <p className="max-w-2xl">
          <strong className="font-semibold text-[#111827]">
            Independent Third-Party Marketplace:
          </strong>{" "}
          Listings below are posted by local contractors and homeowners — separate from
          Arenzovia&apos;s unbiased 2027 cost calculators. Always verify state licenses before hiring.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/classifieds/my-listings/"
            className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#111827] hover:border-[#111827]"
          >
            My Listings
          </Link>
          <Link
            href="/classifieds/pricing/"
            className="rounded-xs border border-[#111827] bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#111827] hover:bg-[#FAF8F5]"
          >
            Upgrade Plans
          </Link>
          {pendingCount > 0 && (
            <Link
              href="/classifieds/admin/"
              className="rounded-xs border border-[#C84B17] bg-[#FAF8F5] px-3 py-2 text-xs font-bold text-[#C84B17]"
            >
              {pendingCount} Pending
            </Link>
          )}
          <Link
            href="/classifieds/post/"
            className="rounded-xs bg-[#C84B17] px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
          >
            Post Classified Ad
          </Link>
        </div>
      </div>

      {/* Filter & Sort Panel */}
      <div className="rounded-xs border border-[#E2DDD5] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE6DD] pb-3.5">
          <div className="flex flex-wrap items-center gap-5">
            {AD_TYPE_TABS.map((tab) => {
              const active = adType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAdType(tab.id)}
                  className={`border-b-2 pb-1.5 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-[#111827] text-[#111827]"
                      : "border-transparent text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  {tab.label}
                  {tab.id === "saved" && bookmarks.length > 0 ? ` (${bookmarks.length})` : ""}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="classifieds-sort" className="font-semibold text-[#6B7280]">
              Sort:
            </label>
            <select
              id="classifieds-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-bold text-[#111827] focus:border-[#111827] focus:outline-none"
            >
              <option value="featured">Featured First</option>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or keyword..."
            aria-label="Search classified listings"
            className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#111827] focus:bg-white focus:outline-none lg:col-span-2"
          />

          <select
            aria-label="Filter by project category"
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
            className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
          >
            <option value="all">All 15 Categories</option>
            {ALL_CALCULATORS.map((calc) => (
              <option key={calc.slug} value={calc.slug}>
                {calc.shortTitle}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by US state"
            value={stateSlug}
            onChange={(e) => setStateSlug(e.target.value)}
            className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
          >
            <option value="all">All 50 US States</option>
            {US_STATES.map((st) => (
              <option key={st.slug} value={st.slug}>
                {st.name} ({st.abbr})
              </option>
            ))}
          </select>

          <div className="flex gap-1.5">
            <input
              type="text"
              maxLength={5}
              value={zipFilter}
              onChange={(e) => setZipFilter(e.target.value)}
              placeholder="ZIP Code"
              aria-label="Filter by US ZIP code"
              className="w-1/2 rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-2.5 py-2 text-xs font-semibold text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
            <select
              aria-label="Service radius"
              value={radiusMiles}
              onChange={(e) => setRadiusMiles(Number(e.target.value))}
              className="w-1/2 rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-2 py-2 text-xs font-semibold text-[#111827] focus:border-[#111827] focus:outline-none"
            >
              <option value={25}>25 mi</option>
              <option value={50}>50 mi</option>
              <option value={100}>100 mi</option>
            </select>
          </div>

          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max Price ($)"
            aria-label="Maximum price filter"
            className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#111827] tabular-nums placeholder:text-[#9CA3AF] focus:border-[#111827] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Contractor Job-Alert Subscription Bar */}
      <div className="mt-5 flex flex-col justify-between gap-3 rounded-xs border border-[#E2DDD5] bg-[#F3F1EC] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#111827]">
            Contractor Job Alerts
          </span>
          <p className="text-xs text-[#4B5563]">
            Get notified by email when homeowners post new projects in your category and state.
          </p>
        </div>
        {alertSubscribed ? (
          <span className="text-xs font-bold text-[#1B5E4A]">
            Subscribed — we will notify you when matching jobs are approved.
          </span>
        ) : (
          <form onSubmit={handleSubscribeAlerts} className="flex w-full gap-2 sm:w-auto">
            <input
              required
              type="email"
              value={alertEmail}
              onChange={(e) => setAlertEmail(e.target.value)}
              placeholder="contractor@company.com"
              aria-label="Email for job alerts"
              className="w-full rounded-xs border border-[#D8D3C8] bg-white px-3 py-2 text-xs text-[#111827] focus:border-[#111827] focus:outline-none sm:w-60"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xs bg-[#111827] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-[#C84B17]"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between text-xs text-[#6B7280]">
        <span>
          Showing <strong className="font-bold text-[#111827]">{approvedListings.length}</strong>{" "}
          approved classifieds
        </span>
        <Link href="/classifieds/admin/" className="font-semibold text-[#4B5563] hover:underline">
          Moderation Queue
        </Link>
      </div>

      {/* Listings Grid OR Local Supply & Tool-Rental Affiliate Fallback */}
      {approvedListings.length === 0 ? (
        <div className="mt-4 space-y-6 rounded-xs border border-[#E2DDD5] bg-white p-8">
          <div className="text-center">
            <p className="font-display text-xl font-bold text-[#111827]">
              No local classifieds matched those exact filters yet.
            </p>
            <p className="mt-1 text-sm text-[#6B7280]">
              Reset your filters, post the first listing in your area, or check national supply
              partners below.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAdType("all");
                  setCategorySlug("all");
                  setStateSlug(initialStateSlug);
                  setZipFilter("");
                  setMaxPrice("");
                  setQuery("");
                }}
                className="rounded-xs border border-[#111827] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111827]"
              >
                Reset Filters
              </button>
              <Link
                href="/classifieds/post/"
                className="rounded-xs bg-[#C84B17] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
              >
                Post Free Ad
              </Link>
            </div>
          </div>

          <div className="border-t border-[#EAE6DD] pt-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
              National Supply &amp; Tool Rental Partners
            </span>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {AFFILIATE_PARTNERS.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="rounded-xs border border-[#E2DDD5] bg-[#FAF8F5] p-4 transition-colors hover:border-[#111827] hover:bg-white"
                >
                  <span className="block text-sm font-bold text-[#111827]">{partner.name}</span>
                  <span className="mt-1 block text-xs text-[#6B7280]">{partner.note}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {approvedListings.map((item) => {
            const meta = adTypeMeta(item.adType);
            const stateInfo = getStateBySlug(item.stateSlug);
            const calcInfo = getCalculatorBySlug(item.categorySlug);
            const isSaved = bookmarks.includes(item.id);

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-xs border bg-white p-6 transition-colors hover:border-[#111827] ${
                  item.isSold ? "border-[#E2DDD5] opacity-70" : "border-[#E2DDD5]"
                }`}
              >
                <div>
                  {item.images && item.images.length > 0 && (
                    <div className="mb-4 aspect-[16/9] overflow-hidden border border-[#EAE6DD] bg-[#FAF8F5]">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    <span className={meta.badgeClass}>{meta.label}</span>
                    <span>{item.createdAt}</span>
                  </div>

                  {/* Clean Plain-Text Status Signals (Zero Pastel Icon Pills) */}
                  {(item.isSold || item.priceReduced || item.openThisWeek || item.isVerifiedPro) && (
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-[0.12em]">
                      {item.isSold && <span className="text-[#B91C1C]">SOLD</span>}
                      {item.priceReduced && <span className="text-[#C84B17]">PRICE REDUCED</span>}
                      {item.openThisWeek && <span className="text-[#1B5E4A]">OPEN THIS WEEK</span>}
                      {item.isVerifiedPro && <span className="text-[#111827]">LICENSE VERIFIED</span>}
                    </div>
                  )}

                  <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#111827]">
                    {item.title}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4B5563]">
                    <span className="font-semibold text-[#111827]">
                      {item.city}, {stateInfo?.abbr ?? item.stateSlug.toUpperCase()}
                      {item.zipCode ? ` ${item.zipCode}` : ""}
                    </span>
                    {calcInfo && (
                      <>
                        <span>·</span>
                        <Link
                          href={`/${calcInfo.slug}/`}
                          className="font-medium text-[#111827] underline underline-offset-2 hover:text-[#C84B17]"
                        >
                          {calcInfo.shortTitle}
                        </Link>
                      </>
                    )}
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>

                  {item.calculatorSnapshot && (
                    <div className="mt-3 border-l-2 border-[#111827] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827]">
                      Attached Estimate:{" "}
                      <strong>
                        {item.calculatorSnapshot.sizeLabel} ·{" "}
                        {item.calculatorSnapshot.materialLabel}
                      </strong>{" "}
                      ({formatCurrency(item.calculatorSnapshot.estimatedLow)}–
                      {formatCurrency(item.calculatorSnapshot.estimatedHigh)})
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-end justify-between gap-2 border-t border-[#EAE6DD] pt-4">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      {item.adType === "job_request"
                        ? "Target Budget"
                        : item.adType === "materials"
                        ? "Asking Price"
                        : "Typical Project Range"}
                    </span>
                    <span className="text-sm font-bold text-[#111827] tabular-nums">
                      {item.priceMin === item.priceMax
                        ? formatCurrency(item.priceMin)
                        : `${formatCurrency(item.priceMin)} – ${formatCurrency(item.priceMax)}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleBookmark(item.id)}
                      className={`rounded-xs border px-3 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                        isSaved
                          ? "border-[#111827] bg-[#111827] text-white"
                          : "border-[#D8D3C8] bg-white text-[#4B5563] hover:border-[#111827]"
                      }`}
                    >
                      {isSaved ? "Saved" : "Save"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openListing(item)}
                      className="rounded-xs bg-[#111827] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#C84B17]"
                    >
                      View
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Listing Detail Modal — Photo Gallery, Before/After, Share, Report & Inquiry */}
      {activeListing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="listing-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xs border border-[#111827] border-t-[3px] border-t-[#C84B17] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6DD] pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  {adTypeMeta(activeListing.adType).label} · {activeListing.city},{" "}
                  {getStateBySlug(activeListing.stateSlug)?.abbr}
                  {activeListing.zipCode ? ` ${activeListing.zipCode}` : ""}
                </span>
                <h3
                  id="listing-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#111827]"
                >
                  {activeListing.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyShareLink(activeListing.id)}
                  className="rounded-xs border border-[#D8D3C8] px-2.5 py-1 text-xs font-bold text-[#111827] hover:border-[#111827]"
                >
                  {shareCopied ? "Link Copied" : "Share"}
                </button>
                <button
                  type="button"
                  aria-label="Close listing details"
                  onClick={() => setActiveListing(null)}
                  className="rounded-xs border border-[#D8D3C8] px-2.5 py-1 text-xs font-bold text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Interactive Multi-Photo Gallery */}
            {activeListing.images && activeListing.images.length > 0 && (
              <div className="mt-4">
                <div className="aspect-[16/9] overflow-hidden border border-[#EAE6DD] bg-[#FAF8F5]">
                  <img
                    src={activeListing.images[activePhotoIdx] ?? activeListing.images[0]}
                    alt={`${activeListing.title} photo ${activePhotoIdx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                {activeListing.images.length > 1 && (
                  <div className="mt-2 flex gap-2">
                    {activeListing.images.map((src, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        className={`h-14 w-20 overflow-hidden border ${
                          idx === activePhotoIdx ? "border-[#111827] ring-1 ring-[#111827]" : "border-[#D8D3C8]"
                        }`}
                      >
                        <img src={src} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Before & After Project Proof */}
            {activeListing.beforeAfter && (
              <div className="mt-5 border border-[#E2DDD5] bg-[#FAF8F5] p-4">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#111827]">
                  Before &amp; After Project Proof
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <div>
                    <span className="mb-1 block text-[10px] font-bold uppercase text-[#6B7280]">
                      Before
                    </span>
                    <img
                      src={activeListing.beforeAfter.beforeImage}
                      alt="Before project"
                      className="aspect-[4/3] w-full border border-[#E2DDD5] object-cover"
                    />
                  </div>
                  <div>
                    <span className="mb-1 block text-[10px] font-bold uppercase text-[#1B5E4A]">
                      After
                    </span>
                    <img
                      src={activeListing.beforeAfter.afterImage}
                      alt="After project"
                      className="aspect-[4/3] w-full border border-[#E2DDD5] object-cover"
                    />
                  </div>
                </div>
                {activeListing.beforeAfter.caption && (
                  <p className="mt-2 text-xs text-[#4B5563]">{activeListing.beforeAfter.caption}</p>
                )}
              </div>
            )}

            <div className="mt-4 space-y-3 text-sm text-[#374151]">
              <p className="leading-relaxed">{activeListing.description}</p>
              <div className="grid grid-cols-2 gap-3 border-y border-[#EAE6DD] py-3 text-xs sm:grid-cols-3">
                <div>
                  <span className="block text-[#6B7280]">Posted By</span>
                  <strong className="font-bold text-[#111827]">{activeListing.contactName}</strong>
                </div>
                <div>
                  <span className="block text-[#6B7280]">Price / Budget</span>
                  <strong className="font-bold text-[#111827] tabular-nums">
                    {formatCurrency(activeListing.priceMin)} –{" "}
                    {formatCurrency(activeListing.priceMax)}
                  </strong>
                </div>
                {activeListing.licenseNumber && (
                  <div>
                    <span className="block text-[#6B7280]">License #</span>
                    <strong className="font-bold text-[#1B5E4A]">
                      {activeListing.licenseNumber}
                      {activeListing.isVerifiedPro ? " (Verified)" : ""}
                    </strong>
                  </div>
                )}
              </div>
            </div>

            {inquirySent ? (
              <div className="mt-5 border-l-2 border-[#111827] bg-[#FAF8F5] p-4 text-xs text-[#111827]">
                <strong className="block font-bold">Inquiry Sent</strong>
                Your message for {activeListing.contactName} has been recorded. Always verify active
                state licenses and collect 3 written itemized bids.
              </div>
            ) : (
              <form onSubmit={handleSendInquiry} className="mt-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#111827]">
                  Send Direct Inquiry
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your Name"
                    className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your Email"
                    className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                  />
                </div>
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="Phone (Optional)"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-xs bg-[#C84B17] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
                >
                  Send Inquiry
                </button>
              </form>
            )}

            {/* Report / Flag Listing Safety Control */}
            <div className="mt-5 border-t border-[#EAE6DD] pt-4">
              {reportSent ? (
                <p className="text-xs font-semibold text-[#B91C1C]">
                  Thank you — this listing has been flagged for moderator review.
                </p>
              ) : !showReportBox ? (
                <button
                  type="button"
                  onClick={() => setShowReportBox(true)}
                  className="text-xs font-semibold text-[#6B7280] underline hover:text-[#B91C1C]"
                >
                  Report suspicious or expired listing
                </button>
              ) : (
                <form onSubmit={handleReportSubmit} className="space-y-2 bg-[#FAF8F5] p-3">
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs text-[#111827]"
                  >
                    <option>Suspected spam or scam</option>
                    <option>Fake license or misleading price</option>
                    <option>Item already sold / expired</option>
                  </select>
                  <input
                    type="text"
                    value={reportNote}
                    onChange={(e) => setReportNote(e.target.value)}
                    placeholder="Optional details for moderators..."
                    className="w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs text-[#111827]"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="rounded-xs bg-[#B91C1C] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      Submit Report
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReportBox(false)}
                      className="rounded-xs border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-semibold text-[#4B5563]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
