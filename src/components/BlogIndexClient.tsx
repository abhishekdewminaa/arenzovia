"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SEED_BLOG_POSTS } from "@/data/blog-posts";
import { getCalculatorBySlug } from "@/data/calculators";
import { loadBlogPosts } from "@/lib/blog-store";
import { BlogPost } from "@/types/blog";

const CATEGORIES: Array<"All" | BlogPost["category"]> = [
  "All",
  "Roofing",
  "Remodeling",
  "Budgeting",
  "DIY vs. Pro",
];

const SEED_SLUGS = new Set(SEED_BLOG_POSTS.map((p) => p.slug));

export function BlogIndexClient() {
  const [posts, setPosts] = useState<BlogPost[]>(SEED_BLOG_POSTS);
  const [category, setCategory] = useState<"All" | BlogPost["category"]>("All");
  const [query, setQuery] = useState("");
  const [readerPost, setReaderPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    setPosts(loadBlogPosts());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat = category === "All" || post.category === category;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [posts, category, query]);

  return (
    <div>
      {/* Filter & Publish Bar */}
      <div className="mb-8 flex flex-col gap-4 border-y border-[#E2DDD5] py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xs border px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                category === cat
                  ? "border-[#111827] bg-[#111827] text-white"
                  : "border-[#D8D3C8] bg-white text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog guides"
            className="w-full rounded-xs border border-[#D8D3C8] bg-white px-3.5 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#111827] focus:outline-none sm:w-56"
          />
          <Link
            href="/blog/publish/"
            className="rounded-xs bg-[#C84B17] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
          >
            Upload Blog Post
          </Link>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((post) => {
          const isStatic = SEED_SLUGS.has(post.slug);
          const relatedCalc = getCalculatorBySlug(post.relatedCalculatorSlug);

          const cardBody = (
            <>
              {post.coverImage && (
                <div className="aspect-[16/9] overflow-hidden border-b border-[#EAE6DD] bg-[#EAE6DD]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    <span className="text-[#C84B17]">{post.category}</span>
                    <span>
                      {post.publishedAt} · {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold leading-snug text-[#111827] group-hover:text-[#C84B17]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4B5563]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EAE6DD] pt-4 text-xs">
                  <span className="font-semibold text-[#6B7280]">
                    {relatedCalc ? `Tool: ${relatedCalc.shortTitle}` : "2027 Guide"}
                  </span>
                  <span className="font-bold uppercase tracking-wider text-[#111827] group-hover:text-[#C84B17]">
                    Read Guide
                  </span>
                </div>
              </div>
            </>
          );

          if (isStatic) {
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="group flex flex-col overflow-hidden rounded-xs border border-[#E2DDD5] bg-white transition-colors hover:border-[#111827]"
              >
                {cardBody}
              </Link>
            );
          }

          return (
            <button
              key={post.slug}
              type="button"
              onClick={() => setReaderPost(post)}
              className="group flex flex-col overflow-hidden rounded-xs border border-[#E2DDD5] bg-white text-left transition-colors hover:border-[#111827]"
            >
              {cardBody}
            </button>
          );
        })}
      </div>

      {/* Reader Modal for Custom Uploaded Posts */}
      {readerPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xs border border-[#111827] bg-white p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6DD] pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
                  {readerPost.category} · {readerPost.publishedAt}
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#111827]">
                  {readerPost.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReaderPost(null)}
                className="rounded-xs border border-[#D8D3C8] px-3 py-1 text-xs font-bold text-[#4B5563] hover:border-[#111827]"
              >
                Close
              </button>
            </div>

            {readerPost.coverImage && (
              <img
                src={readerPost.coverImage}
                alt={readerPost.title}
                className="mt-6 aspect-[16/9] w-full object-cover"
              />
            )}

            <div className="mt-6 space-y-6">
              {readerPost.sections.map((sec, idx) => (
                <section key={idx}>
                  {sec.heading && (
                    <h3 className="font-display text-xl font-bold text-[#111827]">{sec.heading}</h3>
                  )}
                  <p className="mt-2 text-base leading-relaxed text-[#374151]">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-8 border-t border-[#EAE6DD] pt-6">
              <Link
                href={`/${readerPost.relatedCalculatorSlug}/`}
                className="inline-block rounded-xs bg-[#C84B17] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
              >
                Open Related 2027 Cost Calculator
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
