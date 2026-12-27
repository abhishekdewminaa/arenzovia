"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ALL_CALCULATORS } from "@/data/calculators";
import { US_STATES } from "@/data/states";

const QUICK_PICKS = [
  { label: "Roof Replacement", slug: "roof-replacement-cost-calculator" },
  { label: "Kitchen Remodel", slug: "kitchen-remodel-cost-calculator" },
  { label: "HVAC & AC", slug: "hvac-replacement-cost-calculator" },
  { label: "Fence Installation", slug: "fence-installation-cost-calculator" },
  { label: "Interior Painting", slug: "interior-painting-cost-calculator" },
];

export function HeroActionDock() {
  const router = useRouter();
  const [mode, setMode] = useState<"calculator" | "classifieds">("calculator");
  const [query, setQuery] = useState<string>("");
  const [selectedSlug, setSelectedSlug] = useState<string>("roof-replacement-cost-calculator");
  const [selectedState, setSelectedState] = useState<string>("texas");
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_CALCULATORS.slice(0, 6);
    return ALL_CALCULATORS.filter(
      (c) =>
        c.shortTitle.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.materials.some((m) => m.label.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  function handleSelectSuggestion(slug: string, label: string) {
    setSelectedSlug(slug);
    setQuery(label);
    setDropdownOpen(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "classifieds") {
      router.push(`/classifieds/${encodeURIComponent(selectedState)}/`);
      return;
    }
    const targetSlug =
      query.trim() && suggestions.length > 0 ? suggestions[0].slug : selectedSlug;
    router.push(`/${targetSlug}/?state=${encodeURIComponent(selectedState)}`);
  }

  return (
    <div className="relative z-30 mt-8 w-full">
      {/* Mode Switcher */}
      <div className="mb-4 flex items-center gap-6">
        <button
          type="button"
          onClick={() => setMode("calculator")}
          className={`border-b-2 pb-1 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
            mode === "calculator"
              ? "border-[#111827] text-[#111827]"
              : "border-transparent text-[#6B7280] hover:text-[#111827]"
          }`}
        >
          Cost Calculators
        </button>
        <button
          type="button"
          onClick={() => setMode("classifieds")}
          className={`border-b-2 pb-1 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
            mode === "classifieds"
              ? "border-[#111827] text-[#111827]"
              : "border-transparent text-[#6B7280] hover:text-[#111827]"
          }`}
        >
          Local Classifieds
        </button>
      </div>

      {/* Oversized Architectural Search Line (Franklin Azzi Inspired) */}
      <form
        onSubmit={handleSubmit}
        aria-label="Unified project cost and classifieds search"
        {...({
          toolname: "estimate_home_project_cost",
          tooldescription:
            "Search 2027 US home repair cost calculators or local classifieds by project type and US state.",
        } as Record<string, string>)}
        className="grid gap-4 border-b-2 border-[#111827] pb-4 lg:grid-cols-12 lg:items-end"
      >
        <div className="relative lg:col-span-7">
          <input
            id="hero-search-input"
            type="text"
            autoComplete="off"
            value={query}
            onFocus={() => {
              if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current);
              setDropdownOpen(true);
            }}
            onBlur={() => {
              blurTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 160);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setDropdownOpen(true);
            }}
            placeholder={
              mode === "calculator"
                ? "Search project or material (e.g. Roof, Kitchen, HVAC)..."
                : "Search contractors, jobs, or surplus materials..."
            }
            className="w-full bg-transparent font-display text-xl font-bold text-[#111827] placeholder:font-normal placeholder:text-[#9CA3AF] focus:outline-none sm:text-3xl"
          />

          {mode === "calculator" && dropdownOpen && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-40 mt-4 overflow-hidden border border-[#111827] bg-white shadow-xl">
              <div className="border-b border-[#EAE6DD] bg-[#FAF8F5] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                2027 Calculators
              </div>
              <ul className="divide-y divide-[#EAE6DD]">
                {suggestions.map((calc) => (
                  <li key={calc.slug}>
                    <button
                      type="button"
                      onMouseDown={() => handleSelectSuggestion(calc.slug, calc.shortTitle)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#FAF8F5]"
                    >
                      <div>
                        <span className="block text-sm font-bold text-[#111827]">
                          {calc.shortTitle}
                        </span>
                        <span className="block text-xs text-[#6B7280]">
                          {calc.category} · {calc.avgUnitSummary}
                        </span>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-[#111827] tabular-nums">
                        {calc.typicalTotalSummary}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-3 lg:border-l lg:border-[#D8D3C8] lg:pl-6">
          <label
            htmlFor="hero-state-select"
            className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280]"
          >
            US State
          </label>
          <select
            id="hero-state-select"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="mt-1 w-full cursor-pointer bg-transparent text-base font-bold text-[#111827] focus:outline-none"
          >
            {US_STATES.map((st) => (
              <option key={st.slug} value={st.slug}>
                {st.name} ({st.abbr}) · {st.multiplier.toFixed(2)}×
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-xs bg-[#C84B17] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#A93D10]"
          >
            {mode === "calculator" ? "Estimate Cost" : "Browse State"}
          </button>
        </div>
      </form>

      {/* Subtle Quick-Jump Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <span className="font-bold uppercase tracking-[0.12em] text-[#6B7280]">Quick Jump:</span>
        {QUICK_PICKS.map((pick) => (
          <button
            key={pick.slug}
            type="button"
            onClick={() =>
              router.push(`/${pick.slug}/?state=${encodeURIComponent(selectedState)}`)
            }
            className="font-semibold text-[#374151] underline decoration-[#D8D3C8] underline-offset-4 transition-colors hover:text-[#C84B17] hover:decoration-[#C84B17]"
          >
            {pick.label}
          </button>
        ))}
      </div>
    </div>
  );
}
