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

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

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

          {post.answer && (
            <div className="mt-6 rounded-xs border border-[#E2DDD5] border-l-[3px] border-l-[#C84B17] bg-white p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
                Quick Answer
              </div>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#111827]">
                {post.answer}
              </p>
            </div>
          )}

          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div className="mt-6 rounded-xs border border-[#E2DDD5] bg-[#F5F2EC] p-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#111827]">
                Key Takeaways
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#374151]">
                {post.keyTakeaways.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {post.coverImage && (
            <div className="mt-8 overflow-hidden border border-[#E2DDD5] bg-[#EAE6DD]">
              <img
                src={post.coverImage}
                alt={post.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-8 space-y-10">
            {post.sections.map((section, idx) => (
              <section key={idx}>
                {section.heading && (
                  <h2 className="font-display text-2xl font-bold text-[#111827]">
                    {section.heading}
                  </h2>
                )}
                <div className="mt-3 space-y-4">
                  {section.body.split("\n\n").map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base leading-relaxed text-[#374151] sm:text-[17px]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#374151]">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="mt-5 overflow-x-auto rounded-xs border border-[#E2DDD5] bg-white">
                    <table className="w-full border-collapse text-left text-sm">
                      {section.table.caption && (
                        <caption className="border-b border-[#EAE6DD] bg-[#F5F2EC] px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.08em] text-[#4B5563]">
                          {section.table.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="border-b border-[#E2DDD5] bg-[#FAF8F5]">
                          {section.table.columns.map((col, cIdx) => (
                            <th
                              key={cIdx}
                              className="px-4 py-3 font-semibold text-[#111827]"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE6DD]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#FAF8F5]">
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 ${
                                  cellIdx === 0
                                    ? "font-medium text-[#111827]"
                                    : "text-[#374151]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12 border-t border-[#E2DDD5] pt-10">
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 divide-y divide-[#E2DDD5] rounded-xs border border-[#E2DDD5] bg-white">
                {post.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="p-5">
                    <h3 className="font-display text-base font-bold text-[#111827]">
                      {faq.q}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {post.sources && post.sources.length > 0 && (
            <section className="mt-10 border-t border-[#E2DDD5] pt-8">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#4B5563]">
                Sources &amp; Further Reading
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {post.sources.map((src, sIdx) => (
                  <li key={sIdx}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B5E4A] underline-offset-2 hover:underline"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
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
