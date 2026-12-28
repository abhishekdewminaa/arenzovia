import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SEED_BLOG_POSTS } from "@/data/blog-posts";
import { ALL_CALCULATORS } from "@/data/calculators";
import { US_STATES } from "@/data/states";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_CONFIG.lastUpdatedIso);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...["about", "contact", "privacy-policy", "terms", "disclaimer"].map((page) => ({
      url: `${SITE_CONFIG.url}/${page}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
    {
      url: `${SITE_CONFIG.url}/classifieds/`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/classifieds/post/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE_CONFIG.url}/classifieds/pricing/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    ...US_STATES.map((state) => ({
      url: `${SITE_CONFIG.url}/classifieds/${state.slug}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_CONFIG.url}/blog/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/compare-contractor-quotes/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    ...SEED_BLOG_POSTS.map((post) => ({
      url: `${SITE_CONFIG.url}/blog/${post.slug}/`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  const calculatorRoutes: MetadataRoute.Sitemap = ALL_CALCULATORS.map((calc) => ({
    url: `${SITE_CONFIG.url}/${calc.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const stateRoutes: MetadataRoute.Sitemap = SITE_CONFIG.enableStatePages
    ? ALL_CALCULATORS.flatMap((calc) =>
        US_STATES.filter((state) => SITE_CONFIG.indexedStateSlugs.includes(state.slug)).map((state) => ({
          url: `${SITE_CONFIG.url}/${calc.slug}/${state.slug}/`,
          lastModified,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }))
      )
    : [];

  return [...staticRoutes, ...calculatorRoutes, ...stateRoutes];
}
