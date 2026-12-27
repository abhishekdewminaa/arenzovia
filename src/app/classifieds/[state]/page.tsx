import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClassifiedsBoard } from "@/components/ClassifiedsBoard";
import { SITE_CONFIG } from "@/config/site";
import { US_STATES, getStateBySlug } from "@/data/states";

export const dynamicParams = false;

export function generateStaticParams() {
  return US_STATES.map((state) => ({ state: state.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const stateData = getStateBySlug(state);
  if (!stateData) return {};

  const title = `${stateData.name} Home Services, Contractors & Materials Classifieds (${SITE_CONFIG.pricingYear})`;
  const description = `Browse licensed ${stateData.name} contractors (${stateData.exampleCity} & statewide), homeowner job requests, and surplus building materials on Arenzovia.`;
  const canonical = `${SITE_CONFIG.url}/classifieds/${stateData.slug}/`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

export default async function StateClassifiedsPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const stateData = getStateBySlug(state);
  if (!stateData) notFound();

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
        <span className="font-semibold text-[#111827]">{stateData.name}</span>
      </nav>

      <header className="mb-6 border-b border-[#E2DDD5] pb-6">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C84B17]">
          {stateData.name} ({stateData.abbr}) · Labor Index {stateData.multiplier.toFixed(2)}×
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
          {stateData.name} Home Repair, Contractor &amp; Materials Classifieds
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4B5563]">
          Local contractors, homeowner job posts, and surplus building supplies in {stateData.name}{" "}
          ({stateData.exampleCity} &amp; statewide). {stateData.climateCodeNote}
        </p>
      </header>

      <ClassifiedsBoard initialStateSlug={stateData.slug} />
    </div>
  );
}
