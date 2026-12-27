"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_CALCULATORS } from "@/data/calculators";
import { publishCustomBlogPost } from "@/lib/blog-store";
import { uploadListingPhoto } from "@/lib/classifieds-store";
import { BlogPost } from "@/types/blog";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function BlogPublisherForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<BlogPost["category"]>("Budgeting");
  const [readTime, setReadTime] = useState("5 min read");
  const [relatedCalculatorSlug, setRelatedCalculatorSlug] = useState(ALL_CALCULATORS[0].slug);
  const [excerpt, setExcerpt] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [coverImage, setCoverImage] = useState<string>("");
  const [uploadingCover, setUploadingCover] = useState(false);
  const [publishedPost, setPublishedPost] = useState<BlogPost | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadListingPhoto(file);
      setCoverImage(url);
    } finally {
      setUploadingCover(false);
    }
  }

  function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !bodyText.trim()) return;

    // Split paragraphs by blank lines; lines starting with "## " become section headings
    const blocks = bodyText
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);

    const sections: { heading: string; body: string }[] = [];
    let pendingHeading = "";
    for (const block of blocks) {
      if (block.startsWith("## ")) {
        pendingHeading = block.replace(/^##\s+/, "").trim();
      } else {
        sections.push({ heading: pendingHeading, body: block });
        pendingHeading = "";
      }
    }
    if (sections.length === 0) {
      sections.push({ heading: "", body: bodyText.trim() });
    }

    const post: BlogPost = {
      slug: slugify(title) || `post-${Date.now().toString(36)}`,
      title: title.trim(),
      excerpt: excerpt.trim() || sections[0].body.slice(0, 160),
      category,
      publishedAt: new Date().toISOString().slice(0, 10),
      readTime: readTime.trim() || "5 min read",
      coverImage: coverImage || undefined,
      relatedCalculatorSlug,
      sections,
    };

    publishCustomBlogPost(post);
    setPublishedPost(post);
  }

  function handleCopyJson() {
    if (!publishedPost) return;
    navigator.clipboard?.writeText(JSON.stringify(publishedPost, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  }

  if (publishedPost) {
    return (
      <div className="rounded-xs border border-[#111827] border-t-[3px] border-t-[#C84B17] bg-white p-8">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
          Published Successfully
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111827]">
          {publishedPost.title}
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Your post is now live on the Blog Index (`/blog/`). For permanent Google-indexed static
          SEO pages, you can also copy the JSON below and paste it into `src/data/blog-posts.ts`.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/blog/"
            className="rounded-xs bg-[#C84B17] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
          >
            View on Blog Index
          </Link>
          <button
            type="button"
            onClick={handleCopyJson}
            className="rounded-xs border border-[#111827] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#111827] hover:bg-[#FAF8F5]"
          >
            {copiedJson ? "Copied Post JSON" : "Copy Static Post JSON"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPublishedPost(null);
              setTitle("");
              setExcerpt("");
              setBodyText("");
              setCoverImage("");
            }}
            className="rounded-xs border border-[#D8D3C8] px-4 py-3 text-xs font-bold text-[#4B5563]"
          >
            Write Another Post
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handlePublish}
      className="space-y-6 rounded-xs border border-[#E2DDD5] bg-white p-6 sm:p-8"
    >
      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
          Article Title (H1)
        </label>
        <input
          required
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., How Much Does Vinyl Siding Cost in Texas in 2027?"
          className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-base font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as BlogPost["category"])}
            className="w-full rounded-xs border border-[#D8D3C8] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
          >
            <option value="Roofing">Roofing</option>
            <option value="Remodeling">Remodeling</option>
            <option value="Budgeting">Budgeting</option>
            <option value="DIY vs. Pro">DIY vs. Pro</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
            Related 2027 Calculator
          </label>
          <select
            value={relatedCalculatorSlug}
            onChange={(e) => setRelatedCalculatorSlug(e.target.value)}
            className="w-full rounded-xs border border-[#D8D3C8] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
          >
            {ALL_CALCULATORS.map((calc) => (
              <option key={calc.slug} value={calc.slug}>
                {calc.shortTitle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
            Read Time
          </label>
          <input
            type="text"
            value={readTime}
            onChange={(e) => setReadTime(e.target.value)}
            className="w-full rounded-xs border border-[#D8D3C8] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
          Cover Image (Optional)
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleCoverUpload}
          disabled={uploadingCover}
          className="block w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#374151] file:mr-3 file:rounded-xs file:border-0 file:bg-[#111827] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
        />
        {coverImage && (
          <img
            src={coverImage}
            alt="Cover preview"
            className="mt-3 aspect-[16/9] max-h-56 border border-[#E2DDD5] object-cover"
          />
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
          Short Summary / SEO Excerpt
        </label>
        <textarea
          required
          rows={2}
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          placeholder="2-sentence direct answer for Google Search & AI Overviews..."
          className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
          Article Body (Use &ldquo;## Heading&rdquo; on its own line for subheadings)
        </label>
        <textarea
          required
          rows={10}
          value={bodyText}
          onChange={(e) => setBodyText(e.target.value)}
          placeholder={"## Average 2027 Costs\n\nWrite your first paragraph here...\n\n## How to Save on Labor\n\nWrite your next paragraph here..."}
          className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-sm leading-relaxed text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex justify-end border-t border-[#EAE6DD] pt-4">
        <button
          type="submit"
          className="rounded-xs bg-[#C84B17] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
        >
          Publish Blog Post
        </button>
      </div>
    </form>
  );
}
