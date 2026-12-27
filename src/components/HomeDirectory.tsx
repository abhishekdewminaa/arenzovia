"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalculatorCategory, CalculatorConfig } from "@/types/calculator";

interface HomeDirectoryProps {
  calculators: CalculatorConfig[];
}

const CATEGORY_TABS: { id: "All" | CalculatorCategory; label: string }[] = [
  { id: "All", label: "All Projects" },
  { id: "Exterior", label: "Exterior" },
  { id: "Interior", label: "Interior" },
  { id: "Systems", label: "Home Systems" },
];

export function HomeDirectory({ calculators }: HomeDirectoryProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | CalculatorCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return calculators.filter((calc) => {
      const matchesCat = activeCategory === "All" || calc.category === activeCategory;
      const matchesQuery =
        !q ||
        calc.shortTitle.toLowerCase().includes(q) ||
        calc.title.toLowerCase().includes(q) ||
        calc.category.toLowerCase().includes(q) ||
        calc.materials.some((m) => m.label.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [calculators, query, activeCategory]);

  return (
    <section id="calculators" className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-xs border px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-[#D8D3C8] bg-white text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by project or material..."
          aria-label="Search calculators"
          className="w-full rounded-xs border border-[#D8D3C8] bg-white px-4 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#111827] focus:outline-none sm:w-64"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xs border border-[#E2DDD5] bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#111827]">
            No calculators matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
            className="mt-2 text-xs font-bold uppercase tracking-wider text-[#C84B17] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((calc) => (
            <Link
              key={calc.slug}
              href={`/${calc.slug}/`}
              className="group flex flex-col justify-between rounded-xs border border-[#E2DDD5] bg-white p-6 transition-colors hover:border-[#111827]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                  <span>{calc.category}</span>
                  <span>{calc.typicalTimeline}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#111827] group-hover:text-[#C84B17]">
                  {calc.shortTitle} Cost Calculator
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                  {calc.intro}
                </p>
              </div>

              <div className="mt-6 flex items-end justify-between border-t border-[#EAE6DD] pt-4">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                    2027 Typical Range
                  </span>
                  <span className="text-sm font-bold text-[#111827] tabular-nums">
                    {calc.typicalTotalSummary}
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#111827] group-hover:text-[#C84B17]">
                  Estimate
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
