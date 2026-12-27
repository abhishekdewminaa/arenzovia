import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculatorPageView } from "@/components/CalculatorPageView";
import { SITE_CONFIG } from "@/config/site";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/data/calculators";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_CALCULATORS.map((calc) => ({
    slug: calc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = getCalculatorBySlug(slug);
  if (!config) return {};

  const canonical = `${SITE_CONFIG.url}/${config.slug}/`;
  return {
    title: config.title,
    description: config.metaDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: config.title,
      description: config.metaDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = getCalculatorBySlug(slug);
  if (!config) notFound();

  return <CalculatorPageView config={config} />;
}
