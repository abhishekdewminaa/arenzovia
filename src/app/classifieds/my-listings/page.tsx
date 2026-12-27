import type { Metadata } from "next";
import Link from "next/link";
import { MyListingsDashboard } from "@/components/MyListingsDashboard";

export const metadata: Metadata = {
  title: "My Classified Listings — Seller & Contractor Dashboard",
  robots: { index: false, follow: false },
};

export default function MyListingsPage() {
  return (
    <div className="w-full px-6 pb-20 pt-8 lg:px-12 xl:px-16">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6B7280]">
        <Link href="/" className="hover:text-[#111827] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/classifieds/" className="hover:text-[#111827] hover:underline">
          Local Classifieds
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">My Listings</span>
      </nav>

      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
          Seller &amp; Contractor Dashboard
        </h1>
        <p className="mt-2 text-sm text-[#4B5563]">
          Edit pricing, mark surplus items as SOLD, renew 45-day ads, and track views and buyer
          inquiries.
        </p>
      </header>

      <MyListingsDashboard />
    </div>
  );
}
