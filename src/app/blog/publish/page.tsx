import type { Metadata } from "next";
import Link from "next/link";
import { BlogPublisherForm } from "@/components/BlogPublisherForm";

export const metadata: Metadata = {
  title: "Upload & Publish a Blog Post",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PublishBlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 pt-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6B7280]">
        <Link href="/" className="hover:text-[#111827] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/blog/" className="hover:text-[#111827] hover:underline">
          Blog
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">Upload Post</span>
      </nav>

      <header className="mb-6">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
          Upload &amp; Publish a Blog Post
        </h1>
        <p className="mt-2 text-sm text-[#4B5563]">
          Write a new 2027 homeowner guide, attach a cover image, and link it directly to one of
          your 15 calculators to grow Google Search traffic.
        </p>
      </header>

      <BlogPublisherForm />
    </div>
  );
}
