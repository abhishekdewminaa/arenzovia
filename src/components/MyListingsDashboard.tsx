"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStateBySlug } from "@/data/states";
import { loadClassifieds, updateSellerListing } from "@/lib/classifieds-store";
import { formatCurrency } from "@/lib/pricing";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { ClassifiedListing } from "@/types/classifieds";

export function MyListingsDashboard() {
  const [email, setEmail] = useState("");
  const [signedInEmail, setSignedInEmail] = useState<string>("");
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [listings, setListings] = useState<ClassifiedListing[]>([]);
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [newMinPrice, setNewMinPrice] = useState<string>("");

  useEffect(() => {
    setListings(loadClassifieds());
  }, []);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signInWithOtp({ email: clean });
      setMagicLinkSent(true);
    }
    setSignedInEmail(clean);
  }

  const myListings = signedInEmail
    ? listings.filter(
        (l) =>
          l.contactEmail.toLowerCase() === signedInEmail ||
          signedInEmail === "demo@arenzovia.com"
      )
    : [];

  function handleSavePrice(id: string) {
    const num = Number(newMinPrice);
    if (Number.isNaN(num) || num < 0) return;
    setListings(updateSellerListing(id, { priceMin: num }));
    setEditingPriceId(null);
  }

  function handleRenew(id: string) {
    const nextExpiry = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    setListings(updateSellerListing(id, { expiresAt: nextExpiry, isSold: false }));
  }

  if (!signedInEmail) {
    return (
      <div className="max-w-lg rounded-xs border border-[#E2DDD5] bg-white p-8">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
          {isSupabaseConfigured ? "Supabase Magic Link Sign-In" : "Seller & Contractor Portal"}
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#111827]">
          Manage Your Classified Ads
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Enter the email you used to post your listing to edit prices (triggers PRICE REDUCED),
          mark items SOLD, renew 45-day expiration, and view inquiry counts.
        </p>

        <form onSubmit={handleSignIn} className="mt-5 space-y-3">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com (or demo@arenzovia.com)"
            className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-xs bg-[#111827] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#C84B17]"
          >
            {isSupabaseConfigured ? "Send Magic Link" : "Open My Listings"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setSignedInEmail("demo@arenzovia.com")}
          className="mt-4 text-xs font-semibold text-[#6B7280] underline hover:text-[#111827]"
        >
          Preview Seller Dashboard with Demo Listings
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD5] pb-4">
        <div>
          <span className="text-xs text-[#6B7280]">
            Signed in as <strong className="text-[#111827]">{signedInEmail}</strong>
          </span>
          {magicLinkSent && (
            <span className="ml-3 text-xs font-semibold text-[#1B5E4A]">
              Magic link sent to your email.
            </span>
          )}
        </div>
        <div className="flex gap-3">
          <Link
            href="/classifieds/post/"
            className="rounded-xs bg-[#C84B17] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
          >
            Post New Ad
          </Link>
          <button
            type="button"
            onClick={() => setSignedInEmail("")}
            className="rounded-xs border border-[#D8D3C8] bg-white px-3.5 py-2 text-xs font-bold text-[#4B5563]"
          >
            Switch Account
          </button>
        </div>
      </div>

      {myListings.length === 0 ? (
        <div className="rounded-xs border border-[#E2DDD5] bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#111827]">
            No listings found for {signedInEmail}.
          </p>
          <Link
            href="/classifieds/post/"
            className="mt-3 inline-block rounded-xs bg-[#111827] px-4 py-2 text-xs font-bold text-white"
          >
            Post Your First Listing
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myListings.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-xs border border-[#E2DDD5] bg-white p-6 lg:flex-row lg:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  <span>{item.status}</span>
                  <span>
                    {item.city}, {getStateBySlug(item.stateSlug)?.abbr}
                  </span>
                  <span>Expires: {item.expiresAt}</span>
                  {item.isSold && <span className="text-[#B91C1C]">SOLD</span>}
                  {item.priceReduced && <span className="text-[#C84B17]">PRICE REDUCED</span>}
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#111827]">
                  {item.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-5 text-xs text-[#4B5563]">
                  <span>
                    Price:{" "}
                    <strong className="text-[#111827] tabular-nums">
                      {formatCurrency(item.priceMin)}–{formatCurrency(item.priceMax)}
                    </strong>
                  </span>
                  <span>
                    Views: <strong className="text-[#111827] tabular-nums">{item.viewsCount ?? 0}</strong>
                  </span>
                  <span>
                    Inquiries:{" "}
                    <strong className="text-[#1B5E4A] tabular-nums">{item.inquiriesCount ?? 0}</strong>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {editingPriceId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={0}
                      value={newMinPrice}
                      onChange={(e) => setNewMinPrice(e.target.value)}
                      placeholder="New min $"
                      className="w-28 rounded-xs border border-[#111827] px-2 py-1.5 text-xs font-bold tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => handleSavePrice(item.id)}
                      className="rounded-xs bg-[#111827] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPriceId(item.id);
                      setNewMinPrice(String(item.priceMin));
                    }}
                    className="rounded-xs border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-bold text-[#111827] hover:border-[#111827]"
                  >
                    Edit Price
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setListings(updateSellerListing(item.id, { isSold: !item.isSold }))
                  }
                  className="rounded-xs border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-bold text-[#111827] hover:border-[#111827]"
                >
                  {item.isSold ? "Mark Available" : "Mark SOLD"}
                </button>

                <button
                  type="button"
                  onClick={() => handleRenew(item.id)}
                  className="rounded-xs border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-bold text-[#111827] hover:border-[#111827]"
                >
                  Renew +45d
                </button>

                <Link
                  href="/classifieds/pricing/"
                  className="rounded-xs bg-[#C84B17] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#A93D10]"
                >
                  Promote
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
