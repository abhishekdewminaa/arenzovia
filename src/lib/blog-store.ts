"use client";

import { SEED_BLOG_POSTS } from "@/data/blog-posts";
import { BlogPost } from "@/types/blog";

const BLOG_STORAGE_KEY = "arenzovia_blog_posts_v1";

export function loadBlogPosts(): BlogPost[] {
  if (typeof window === "undefined") return SEED_BLOG_POSTS;
  try {
    const raw = window.localStorage.getItem(BLOG_STORAGE_KEY);
    if (!raw) return SEED_BLOG_POSTS;
    const custom = JSON.parse(raw) as BlogPost[];
    if (!Array.isArray(custom)) return SEED_BLOG_POSTS;
    const customSlugs = new Set(custom.map((p) => p.slug));
    return [...custom, ...SEED_BLOG_POSTS.filter((p) => !customSlugs.has(p.slug))];
  } catch {
    return SEED_BLOG_POSTS;
  }
}

export function publishCustomBlogPost(post: BlogPost): BlogPost[] {
  const existing = loadBlogPosts();
  const seedSlugs = new Set(SEED_BLOG_POSTS.map((p) => p.slug));
  const customOnly = existing.filter((p) => !seedSlugs.has(p.slug) && p.slug !== post.slug);
  const nextCustom = [post, ...customOnly];
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(nextCustom));
    } catch {
      // Ignore storage quota errors
    }
  }
  return [post, ...existing.filter((p) => p.slug !== post.slug)];
}
