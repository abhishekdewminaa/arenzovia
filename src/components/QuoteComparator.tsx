"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ALL_CALCULATORS } from "@/data/calculators";

interface ContractorQuote {
  id: string;
  label: string;
  company: string;
  totalPrice: number;
  depositPct: number;
  warrantyYears: number;
  includesPermits: boolean;
  includesDisposal: boolean;
  itemizedMaterials: boolean;
  licensedAndInsured: boolean;
}

const DEFAULT_QUOTES: ContractorQuote[] = [
  {
    id: "a",
    label: "Quote A",
    company: "Contractor A",
    totalPrice: 12400,
    depositPct: 50,
    warrantyYears: 2,
    includesPermits: false,
    includesDisposal: false,
    itemizedMaterials: false,
    licensedAndInsured: true,
  },
  {
    id: "b",
    label: "Quote B",
    company: "Contractor B",
    totalPrice: 14800,
    depositPct: 20,
    warrantyYears: 10,
    includesPermits: true,
    includesDisposal: true,
    itemizedMaterials: true,
    licensedAndInsured: true,
  },
  {
    id: "c",
    label: "Quote C",
    company: "Contractor C",
    totalPrice: 18900,
    depositPct: 25,
    warrantyYears: 10,
    includesPermits: true,
    includesDisposal: true,
    itemizedMaterials: true,
    licensedAndInsured: true,
  },
];

function formatUsd(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(n)));
}

export function QuoteComparator() {
  const [projectSlug, setProjectSlug] = useState("roof-replacement-cost-calculator");
  const [quotes, setQuotes] = useState<ContractorQuote[]>(DEFAULT_QUOTES);

  const selectedCalc = useMemo(
    () => ALL_CALCULATORS.find((c) => c.slug === projectSlug) ?? ALL_CALCULATORS[0],
    [projectSlug]
  );

  function updateQuote(id: string, patch: Partial<ContractorQuote>) {
    setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  const analysis = useMemo(() => {
    const validPrices = quotes.map((q) => q.totalPrice).filter((p) => p > 0);
    const avgPrice =
      validPrices.length > 0
        ? validPrices.reduce((acc, p) => acc + p, 0) / validPrices.length
        : 0;

    return quotes.map((q) => {
      const flags: string[] = [];
      let estimatedHidden = 0;

      if (q.depositPct > 30) {
        flags.push(`High deposit (${q.depositPct}% — standard US norm is 10%–30%)`);
      }
      if (!q.includesPermits) {
        flags.push("Permits excluded (often $150–$900 extra)");
        estimatedHidden += 400;
      }
      if (!q.includesDisposal) {
        flags.push("Debris/tear-off disposal excluded (often $400–$1,800 extra)");
        estimatedHidden += 900;
      }
      if (!q.itemizedMaterials) {
        flags.push("Lump-sum bid — missing itemized material specs");
      }
      if (!q.licensedAndInsured) {
        flags.push("License / general liability insurance not verified");
      }
      if (avgPrice > 0 && q.totalPrice > 0 && q.totalPrice < avgPrice * 0.75) {
        flags.push("25%+ below average — check for missing scope or thin materials");
      }

      const trueEffectiveCost = q.totalPrice + estimatedHidden;
      const score =
        100 -
        flags.length * 14 +
        Math.min(q.warrantyYears, 10) * 1.5 -
        (avgPrice > 0 ? Math.max(0, (trueEffectiveCost - avgPrice) / avgPrice) * 20 : 0);

      return {
        ...q,
        flags,
        estimatedHidden,
        trueEffectiveCost,
        score: Math.max(0, Math.min(100, Math.round(score))),
      };
    });
  }, [quotes]);

  const bestQuote = useMemo(() => {
    return [...analysis].sort((a, b) => b.score - a.score)[0];
  }, [analysis]);

  return (
    <div className="space-y-8">
      {/* Project selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xs border border-[#E2DDD5] bg-white p-5">
        <div>
          <label
            htmlFor="project-select"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]"
          >
            Project Type (2027 US Benchmark)
          </label>
          <select
            id="project-select"
            value={projectSlug}
            onChange={(e) => setProjectSlug(e.target.value)}
            className="mt-1.5 rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-sm font-semibold text-[#111827] focus:border-[#111827] focus:outline-none"
          >
            {ALL_CALCULATORS.map((calc) => (
              <option key={calc.slug} value={calc.slug}>
                {calc.shortTitle} ({calc.typicalTotalSummary})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/${selectedCalc.slug}/`}
            className="rounded-xs border border-[#111827] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#111827] hover:bg-[#111827] hover:text-white"
          >
            Open {selectedCalc.shortTitle} Calculator
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xs bg-[#C84B17] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
          >
            Print Comparison
          </button>
        </div>
      </div>

      {/* 3 Quote Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {analysis.map((q) => {
          const isBest = bestQuote && bestQuote.id === q.id;
          return (
            <div
              key={q.id}
              className={`flex flex-col justify-between rounded-xs border bg-white p-6 ${
                isBest
                  ? "border-[#1B5E4A] border-t-[3px] border-t-[#1B5E4A]"
                  : "border-[#E2DDD5]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    {q.label}
                  </span>
                  {isBest && (
                    <span className="rounded-xs bg-[#1B5E4A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                      Best Overall Value
                    </span>
                  )}
                </div>

                <input
                  type="text"
                  value={q.company}
                  onChange={(e) => updateQuote(q.id, { company: e.target.value })}
                  aria-label={`${q.label} company name`}
                  className="mt-2 w-full rounded-xs border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-2 font-display text-base font-bold text-[#111827] focus:border-[#111827] focus:outline-none"
                />

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#4B5563]">
                      Quoted Price ($)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={q.totalPrice}
                      onChange={(e) =>
                        updateQuote(q.id, { totalPrice: Number(e.target.value) || 0 })
                      }
                      className="mt-1 w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-2 text-sm font-bold text-[#111827] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#4B5563]">
                      Deposit Asked (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={q.depositPct}
                      onChange={(e) =>
                        updateQuote(q.id, { depositPct: Number(e.target.value) || 0 })
                      }
                      className="mt-1 w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-2 text-sm font-bold text-[#111827] tabular-nums"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-[11px] font-semibold text-[#4B5563]">
                    Workmanship Warranty (Years)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={q.warrantyYears}
                    onChange={(e) =>
                      updateQuote(q.id, { warrantyYears: Number(e.target.value) || 0 })
                    }
                    className="mt-1 w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-2 text-sm font-semibold text-[#111827] tabular-nums"
                  />
                </div>

                <div className="mt-4 space-y-2 border-t border-[#EAE6DD] pt-4 text-xs text-[#374151]">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={q.includesPermits}
                      onChange={(e) => updateQuote(q.id, { includesPermits: e.target.checked })}
                      className="h-4 w-4 accent-[#111827]"
                    />
                    Includes municipal permits &amp; inspections
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={q.includesDisposal}
                      onChange={(e) => updateQuote(q.id, { includesDisposal: e.target.checked })}
                      className="h-4 w-4 accent-[#111827]"
                    />
                    Includes tear-off &amp; haul-away disposal
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={q.itemizedMaterials}
                      onChange={(e) => updateQuote(q.id, { itemizedMaterials: e.target.checked })}
                      className="h-4 w-4 accent-[#111827]"
                    />
                    Itemizes exact material brands &amp; grades
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={q.licensedAndInsured}
                      onChange={(e) => updateQuote(q.id, { licensedAndInsured: e.target.checked })}
                      className="h-4 w-4 accent-[#111827]"
                    />
                    Verified state license &amp; liability insurance
                  </label>
                </div>
              </div>

              {/* Score & Red Flags */}
              <div className="mt-5 border-t border-[#EAE6DD] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-[#6B7280]">
                    Adjusted True Cost
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#111827] tabular-nums">
                    {formatUsd(q.trueEffectiveCost)}
                  </span>
                </div>
                {q.estimatedHidden > 0 && (
                  <p className="mt-0.5 text-[11px] text-[#B45309]">
                    Includes ~{formatUsd(q.estimatedHidden)} estimated excluded permits/disposal
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#4B5563]">Bid Quality Score</span>
                  <span className="font-bold text-[#1B5E4A] tabular-nums">{q.score} / 100</span>
                </div>

                {q.flags.length > 0 ? (
                  <ul className="mt-3 space-y-1.5 rounded-xs border border-[#F3D9B1] bg-[#FFFBEB] p-3 text-xs text-[#92400E]">
                    {q.flags.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-3 rounded-xs border border-[#C6E6D8] bg-[#F0FDF4] p-3 text-xs font-semibold text-[#1B5E4A]">
                    No major contract red flags detected.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
