import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculatorPageView } from "@/components/CalculatorPageView";
import { SITE_CONFIG } from "@/config/site";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { US_STATES, getStateBySlug } from "@/data/states";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_CALCULATORS.flatMap((calc) =>
    US_STATES.map((state) => ({
      slug: calc.slug,
      state: state.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; state: string }>;
}): Promise<Metadata> {
  const { slug, state } = await params;
  const config = getCalculatorBySlug(slug);
  const stateData = getStateBySlug(state);
  if (!config || !stateData) return {};

  const title = `${config.shortTitle} Cost in ${stateData.name} (${SITE_CONFIG.pricingYear} Calculator)`;
  const description = `Calculate ${SITE_CONFIG.pricingYear} ${config.shortTitle.toLowerCase()} costs in ${stateData.name} (${stateData.exampleCity} & statewide) with a ${stateData.multiplier.toFixed(2)}× labor index. Typical permits: ${stateData.permitRange}.`;
  const canonical = `${SITE_CONFIG.url}/${config.slug}/${stateData.slug}/`;

  const indexable = SITE_CONFIG.indexedStateSlugs.includes(stateData.slug);

  return {
    title,
    description,
    alternates: { canonical },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function StateCalculatorPage({
  params,
}: {
  params: Promise<{ slug: string; state: string }>;
}) {
  const { slug, state } = await params;
  const config = getCalculatorBySlug(slug);
  const stateData = getStateBySlug(state);
  if (!config || !stateData) notFound();

  return <CalculatorPageView config={config} stateData={stateData} />;
}
