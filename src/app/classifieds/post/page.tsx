import type { Metadata } from "next";
import Link from "next/link";
import { PostClassifiedForm } from "@/components/PostClassifiedForm";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Post a Free Home Services or Job Classified Ad",
  description:
    "Post a free 45-day homeowner job request, licensed contractor service ad, or surplus building materials listing in 4 fast steps on Arenzovia.",
  alternates: { canonical: `${SITE_CONFIG.url}/classifieds/post/` },
};

export default function PostClassifiedPage() {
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
        <span className="font-semibold text-[#111827]">Post Free Ad</span>
      </nav>

      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Post a Free Classified Ad
          </h1>
          <p className="mt-2 text-sm text-[#4B5563]">
            Complete 4 quick steps to publish your homeowner job request, licensed contractor
            service, or surplus building materials across 50 US states.
          </p>
        </header>

        <PostClassifiedForm />
      </div>
    </div>
  );
}
