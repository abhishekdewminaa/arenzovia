import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { SEED_BLOG_POSTS, getSeedBlogPostBySlug } from "@/data/blog-posts";
import { getCalculatorBySlug } from "@/data/calculators";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEED_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getSeedBlogPostBySlug(slug);
  if (!post) return {};
  const canonical = `${SITE_CONFIG.url}/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
      type: "article",
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getSeedBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedCalc = getCalculatorBySlug(post.relatedCalculatorSlug);
  const authorName = post.author ?? SITE_CONFIG.editorialAuthor;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}/`,
    ...(post.coverImage ? { image: `${SITE_CONFIG.url}${post.coverImage}` } : {}),
    author: {
      "@type": "Organization",
      name: authorName,
      url: `${SITE_CONFIG.url}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.url}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.url}/blog/` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_CONFIG.url}/blog/${post.slug}/` },
    ],
  };

  return (
    <div className="w-full px-6 pb-20 pt-8 lg:px-12 xl:px-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#6B7280]">
        <Link href="/" className="hover:text-[#111827] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/blog/" className="hover:text-[#111827] hover:underline">
          Blog
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">{post.category}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#C84B17]">
            {post.category} · {post.publishedAt} · {post.readTime}
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl sm:leading-[1.08]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#4B5563]">{post.excerpt}</p>
          <p className="mt-3 text-xs text-[#6B7280]">
            By <strong className="font-semibold text-[#111827]">{authorName}</strong> · Published{" "}
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <>
                {" "}· Updated <time dateTime={post.updatedAt}>{post.updatedAt}</time>
              </>
            )}
          </p>

          {post.coverImage && (
            <div className="mt-8 overflow-hidden border border-[#E2DDD5] bg-[#EAE6DD]">
              <img
                src={post.coverImage}
                alt={post.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-8 space-y-8">
            {post.sections.map((section, idx) => (
              <section key={idx}>
                {section.heading && (
                  <h2 className="font-display text-2xl font-bold text-[#111827]">
                    {section.heading}
                  </h2>
                )}
                <p className="mt-3 text-base leading-relaxed text-[#374151] sm:text-[17px]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          {relatedCalc && (
            <div className="rounded-xs border border-[#111827] border-t-[3px] border-t-[#C84B17] bg-[#111827] p-6 text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D1D5DB]">
                Interactive 2027 Tool
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold">{relatedCalc.shortTitle}</h2>
              <p className="mt-2 text-sm text-[#D1D5DB]">
                Typical US range: <strong className="text-white">{relatedCalc.typicalTotalSummary}</strong>
              </p>
              <Link
                href={`/${relatedCalc.slug}/`}
                className="mt-5 inline-flex w-full items-center justify-center rounded-xs bg-[#C84B17] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
              >
                Open Cost Calculator
              </Link>
            </div>
          )}

          <div className="rounded-xs border border-[#E2DDD5] bg-white p-6">
            <h3 className="font-display text-base font-bold text-[#111827]">
              More 2027 Homeowner Guides
            </h3>
            <ul className="mt-4 divide-y divide-[#EAE6DD] text-sm">
              {SEED_BLOG_POSTS.filter((p) => p.slug !== post.slug).map((other) => (
                <li key={other.slug} className="py-3">
                  <Link
                    href={`/blog/${other.slug}/`}
                    className="font-semibold text-[#111827] hover:text-[#C84B17]"
                  >
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
