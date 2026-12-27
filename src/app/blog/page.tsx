import type { Metadata } from "next";
import Link from "next/link";
import { BlogIndexClient } from "@/components/BlogIndexClient";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "2027 Home Cost Guides & Remodeling Blog",
  description:
    "Data-backed 2027 US home repair guides, contractor quote checklists, and DIY vs. Pro budgeting articles from Arenzovia.",
  alternates: { canonical: `${SITE_CONFIG.url}/blog/` },
};

export default function BlogPage() {
  return (
    <div className="w-full px-6 pb-20 pt-8 lg:px-12 xl:px-16">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6B7280]">
        <Link href="/" className="hover:text-[#111827] hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">Blog &amp; Cost Guides</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
          2027 Home Cost Guides &amp; Blog
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          Practical US homeowner guides on remodeling budgets, comparing contractor bids, and
          deciding when to DIY versus hire a licensed pro.
        </p>
      </header>

      <BlogIndexClient />
    </div>
  );
}
