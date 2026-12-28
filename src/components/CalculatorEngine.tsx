"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { REGION_TIERS, US_STATES } from "@/data/states";
import { broadcastQuoteRequest } from "@/lib/classifieds-store";
import { calculateEstimate, formatCurrency, formatUnitPrice } from "@/lib/pricing";
import { CalculatorConfig, StatePricingData } from "@/types/calculator";

interface CalculatorEngineProps {
  config: CalculatorConfig;
  initialStateData?: StatePricingData;
}

const CONTINGENCY_OPTIONS = [0, 10, 15, 20] as const;

export function CalculatorEngine({ config, initialStateData }: CalculatorEngineProps) {
  const [size, setSize] = useState<number>(config.defaultSize);
  const [materialId, setMaterialId] = useState<string>(config.defaultMaterialId);
  const [locationMode, setLocationMode] = useState<"region" | "state">(
    initialStateData ? "state" : "region"
  );
  const [regionId, setRegionId] = useState<string>(
    initialStateData ? initialStateData.regionTierId : "national-avg"
  );
  const [selectedStateSlug, setSelectedStateSlug] = useState<string>(
    initialStateData ? initialStateData.slug : "texas"
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(
    config.addons.filter((a) => a.defaultEnabled).map((a) => a.id)
  );
  const [isDiy, setIsDiy] = useState<boolean>(false);
  const [contingencyPct, setContingencyPct] = useState<number>(10);
  const [copied, setCopied] = useState<boolean>(false);

  // Builder-Branded Printout fields (#3)
  const [showBranding, setShowBranding] = useState<boolean>(false);
  const [builderCompany, setBuilderCompany] = useState<string>("");
  const [builderContact, setBuilderContact] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");

  // Embed Calculator Modal (#2)
  const [showEmbedModal, setShowEmbedModal] = useState<boolean>(false);
  const [embedCopied, setEmbedCopied] = useState<boolean>(false);

  // 1-Click "Get 3 Local Quotes" Broadcast Modal
  const [showQuoteModal, setShowQuoteModal] = useState<boolean>(false);
  const [quoteName, setQuoteName] = useState<string>("");
  const [quoteEmail, setQuoteEmail] = useState<string>("");
  const [quoteZip, setQuoteZip] = useState<string>("");
  const [routedPros, setRoutedPros] = useState<string[] | null>(null);

  function handleBroadcastQuotes(e: React.FormEvent) {
    e.preventDefault();
    if (!quoteName.trim() || !quoteEmail.trim()) return;
    const res = broadcastQuoteRequest({
      categorySlug: config.slug,
      stateSlug: locationMode === "state" ? activeState.slug : "texas",
      zipCode: quoteZip.trim() || undefined,
      homeownerName: quoteName.trim(),
      homeownerEmail: quoteEmail.trim(),
      snapshot: {
        calculatorSlug: config.slug,
        calculatorTitle: config.title,
        sizeLabel: `${size.toLocaleString()} ${config.unitLabel}`,
        materialLabel: estimate.material.label,
        estimatedLow: estimate.totalLow,
        estimatedHigh: estimate.totalHigh,
        locationLabel,
      },
    });
    setRoutedPros(res.routedToNames);
  }

  const embedSnippet = `<iframe src="https://arenzovia.com/${config.slug}/" width="100%" height="920" style="border:1px solid #E2DDD5;" loading="lazy" title="${config.title}"></iframe>\n<p style="font-size:12px;margin-top:6px;">Powered by <a href="https://arenzovia.com/${config.slug}/" target="_blank" rel="noopener">Arenzovia 2027 US Home Cost Index</a></p>`;

  function handleCopyEmbed() {
    navigator.clipboard?.writeText(embedSnippet);
    setEmbedCopied(true);
    setTimeout(() => setEmbedCopied(false), 2000);
  }

  // Honor ?state=<slug> passed from the Homepage Floating Hero Action Dock
  useEffect(() => {
    if (initialStateData || typeof window === "undefined") return;
    const stateParam = new URLSearchParams(window.location.search).get("state");
    if (stateParam && US_STATES.some((s) => s.slug === stateParam)) {
      setLocationMode("state");
      setSelectedStateSlug(stateParam);
    }
  }, [initialStateData]);

  const activeRegion = useMemo(
    () => REGION_TIERS.find((r) => r.id === regionId) ?? REGION_TIERS[2],
    [regionId]
  );

  const activeState = useMemo(
    () => US_STATES.find((s) => s.slug === selectedStateSlug) ?? US_STATES[42],
    [selectedStateSlug]
  );

  const multiplier = locationMode === "state" ? activeState.multiplier : activeRegion.multiplier;
  const locationLabel =
    locationMode === "state"
      ? `${activeState.name} (${activeState.multiplier.toFixed(2)}×)`
      : `${activeRegion.label} (${activeRegion.multiplier.toFixed(2)}×)`;

  const estimate = useMemo(
    () =>
      calculateEstimate({
        config,
        size,
        materialId,
        regionMultiplier: multiplier,
        selectedAddonIds,
        isDiy,
        contingencyPct,
      }),
    [config, size, materialId, multiplier, selectedAddonIds, isDiy, contingencyPct]
  );

  function toggleAddon(id: string) {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleCopySummary() {
    const lines = [
      `${config.title} — Arenzovia 2027 Estimate Ledger`,
      `Project Size: ${size.toLocaleString()} ${config.unitLabel}`,
      `Material / Scope: ${estimate.material.label}`,
      `Install Mode: ${isDiy ? "DIY (Materials & Supplies)" : "Hire a Licensed Pro"}`,
      `Location Factor: ${locationLabel}`,
      `Subtotal: ${formatCurrency(estimate.subtotalLow)} – ${formatCurrency(estimate.subtotalHigh)}`,
      contingencyPct > 0
        ? `Contingency (+${contingencyPct}%): ${formatCurrency(estimate.contingencyLow)} – ${formatCurrency(estimate.contingencyHigh)}`
        : null,
      `Estimated Total: ${formatCurrency(estimate.totalLow)} – ${formatCurrency(estimate.totalHigh)} (Midpoint: ${formatCurrency(estimate.midpoint)})`,
      `Reference: https://arenzovia.com/${config.slug}/`,
    ].filter(Boolean);

    navigator.clipboard?.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const hvacTons =
    config.slug === "hvac-replacement-cost-calculator"
      ? Math.max(1.5, Math.round((size / 600) * 2) / 2)
      : null;

  const [activeScenario, setActiveScenario] = useState<"custom" | "budget" | "popular" | "premium">(
    "popular"
  );

  function applyScenario(mode: "budget" | "popular" | "premium") {
    setActiveScenario(mode);
    const presets = config.sizePresets;
    const mats = config.materials;
    if (mode === "budget") {
      setSize(presets[0]?.value ?? config.minSize);
      setMaterialId(mats[0]?.id ?? config.defaultMaterialId);
      setSelectedAddonIds([]);
      setContingencyPct(10);
    } else if (mode === "popular") {
      setSize(config.defaultSize);
      setMaterialId(config.defaultMaterialId);
      setSelectedAddonIds(config.addons.filter((a) => a.defaultEnabled).map((a) => a.id));
      setContingencyPct(10);
    } else {
      setSize(presets[presets.length - 1]?.value ?? config.maxSize);
      setMaterialId(mats[mats.length - 1]?.id ?? config.defaultMaterialId);
      setSelectedAddonIds(config.addons.map((a) => a.id));
      setContingencyPct(15);
    }
  }

  return (
    <section aria-label="Interactive cost calculator" className="relative">
      {/* Guided 1-Click Scenario Bar (Makes Exploring Effortless & Fun) */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xs border border-[#E2DDD5] bg-white px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#486581]">
          <span className="font-bold uppercase tracking-[0.12em] text-[#C84B17]">Quick Start:</span>
          <span>Pick a typical US project or customize every detail below</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "budget", label: "Budget Starter" },
              { id: "popular", label: "Most Popular US" },
              { id: "premium", label: "Premium Upgrade" },
            ] as const
          ).map((item) => {
            const isActive = activeScenario === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => applyScenario(item.id)}
                className={`rounded-xs border px-3 py-1.5 text-xs font-bold transition-colors ${
                  isActive
                    ? "border-[#102A43] bg-[#102A43] text-white"
                    : "border-[#D8D3C8] bg-[#FAF8F5] text-[#102A43] hover:border-[#C84B17] hover:text-[#C84B17]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: ARCHITECTURAL PAPER INPUT SHEET */}
        <div className="space-y-6 rounded-xs border border-[#E2DDD5] bg-white p-6 sm:p-8 lg:col-span-7">
          {/* 01. Project Size */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="project-size-input"
                className="text-xs font-bold uppercase tracking-[0.1em] text-[#102A43]"
              >
                01 · {config.sizeInputLabel}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="project-size-input"
                  type="number"
                  min={config.minSize}
                  max={config.maxSize}
                  step={config.sizeStep}
                  value={size}
                  onChange={(e) => {
                    const parsed = Number(e.target.value);
                    if (!Number.isNaN(parsed)) setSize(parsed);
                  }}
                  onBlur={() => {
                    setSize((curr) =>
                      Math.max(config.minSize, Math.min(config.maxSize, curr || config.defaultSize))
                    );
                  }}
                  className="w-28 rounded border border-[#BCCCDC] bg-[#FAF9F6] px-3 py-1.5 text-right text-sm font-bold text-[#102A43] tabular-nums focus:border-[#102A43] focus:bg-white focus:outline-none"
                />
                <span className="text-xs font-semibold text-[#627D98]">{config.unitLabel}</span>
              </div>
            </div>

            <input
              type="range"
              aria-label={config.sizeInputLabel}
              min={config.minSize}
              max={config.maxSize}
              step={config.sizeStep}
              value={Math.max(config.minSize, Math.min(config.maxSize, size))}
              onChange={(e) => setSize(Number(e.target.value))}
              className="editorial-range mt-4 w-full"
            />

            <div className="mt-3 flex flex-wrap gap-2">
              {config.sizePresets.map((preset) => {
                const active = size === preset.value;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setSize(preset.value)}
                    className={`rounded border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? "border-[#102A43] bg-[#102A43] text-white"
                        : "border-[#DEDAD0] bg-[#FAF9F6] text-[#334E68] hover:border-[#102A43] hover:text-[#102A43]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {hvacTons !== null && (
              <p className="mt-3 border-l-2 border-[#1B5E4A] bg-[#F3F7F5] px-3 py-2 text-xs text-[#102A43]">
                Estimated Cooling/Heating Capacity:{" "}
                <strong className="font-bold tabular-nums">{hvacTons} tons</strong> (~600 sq ft per
                ton rule of thumb).
              </p>
            )}
            {config.sizeHelperText && (
              <p className="mt-2 text-xs leading-relaxed text-[#627D98]">{config.sizeHelperText}</p>
            )}
          </div>

          <hr className="border-[#EDEAE3]" />

          {/* 02. Material / Scope Selector */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#102A43]">
                02 · Material or Project Scope
              </span>
              <span className="text-[11px] font-medium text-[#627D98]">2027 US Installed Rates</span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {config.materials.map((mat) => {
                const active = mat.id === estimate.material.id;
                const priceBadge =
                  config.pricingMode === "per_unit"
                    ? `${formatUnitPrice(mat.low)}–${formatUnitPrice(mat.high)}/${config.unitSingular}`
                    : `${formatCurrency(mat.low)}–${formatCurrency(mat.high)}`;

                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialId(mat.id)}
                    className={`flex flex-col justify-between rounded border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#1B5E4A] bg-[#F4F8F6] ring-1 ring-[#1B5E4A]"
                        : "border-[#E5E1D8] bg-white hover:border-[#9FB3C8]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-[#102A43]">{mat.label}</span>
                      {active && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B5E4A]">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#627D98]">{mat.shortSpec}</p>
                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#EDEAE3] pt-2">
                      <span className="text-xs font-bold text-[#102A43] tabular-nums">
                        {priceBadge}
                      </span>
                      <span className="text-[11px] font-medium text-[#486581]">
                        {mat.lifespanOrTimeline}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-[#EDEAE3]" />

          {/* 03. US Region / State Multiplier */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#102A43]">
                03 · US Region or State
              </span>
              <div className="inline-flex rounded border border-[#D6D1C7] bg-[#FAF9F6] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLocationMode("region")}
                  className={`rounded-xs px-2.5 py-1 transition-colors ${
                    locationMode === "region"
                      ? "bg-[#102A43] text-white"
                      : "text-[#486581] hover:text-[#102A43]"
                  }`}
                >
                  By Region
                </button>
                <button
                  type="button"
                  onClick={() => setLocationMode("state")}
                  className={`rounded-xs px-2.5 py-1 transition-colors ${
                    locationMode === "state"
                      ? "bg-[#102A43] text-white"
                      : "text-[#486581] hover:text-[#102A43]"
                  }`}
                >
                  By US State
                </button>
              </div>
            </div>

            {locationMode === "region" ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {REGION_TIERS.map((tier) => {
                  const active = regionId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setRegionId(tier.id)}
                      className={`rounded border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "border-[#102A43] bg-[#102A43] text-white"
                          : "border-[#E5E1D8] bg-white text-[#102A43] hover:border-[#9FB3C8]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold">{tier.label}</span>
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            active ? "text-[#D4A039]" : "text-[#1B5E4A]"
                          }`}
                        >
                          {tier.multiplier.toFixed(2)}×
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-[11px] ${
                          active ? "text-[#BCCCDC]" : "text-[#627D98]"
                        }`}
                      >
                        {tier.examples}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <select
                  aria-label="Select US State"
                  value={selectedStateSlug}
                  onChange={(e) => setSelectedStateSlug(e.target.value)}
                  className="w-full rounded border border-[#BCCCDC] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#102A43] focus:border-[#102A43] focus:outline-none"
                >
                  {US_STATES.map((st) => (
                    <option key={st.slug} value={st.slug}>
                      {st.name} ({st.abbr}) — {st.multiplier.toFixed(2)}× regional labor index
                    </option>
                  ))}
                </select>
                <p className="mt-2 border-l-2 border-[#D4A039] bg-[#FAF9F6] px-3 py-2 text-xs text-[#334E68]">
                  <strong className="text-[#102A43]">{activeState.name} local note:</strong>{" "}
                  {activeState.climateCodeNote} Typical permits: {activeState.permitRange}.
                </p>
              </div>
            )}
          </div>

          <hr className="border-[#EDEAE3]" />

          {/* 04. Hire a Pro vs DIY + 05. Contingency */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#102A43]">
                04 · Installation Mode
              </span>
              <div className="grid grid-cols-2 gap-1 rounded border border-[#D6D1C7] bg-[#FAF9F6] p-1">
                <button
                  type="button"
                  onClick={() => setIsDiy(false)}
                  className={`rounded-xs py-2 text-xs font-semibold transition-colors ${
                    !isDiy ? "bg-[#102A43] text-white" : "text-[#486581] hover:text-[#102A43]"
                  }`}
                >
                  Hire a Pro
                </button>
                <button
                  type="button"
                  onClick={() => setIsDiy(true)}
                  className={`rounded-xs py-2 text-xs font-semibold transition-colors ${
                    isDiy ? "bg-[#1B5E4A] text-white" : "text-[#486581] hover:text-[#102A43]"
                  }`}
                >
                  DIY (Materials)
                </button>
              </div>
            </div>

            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-[#102A43]">
                05 · Contingency Reserve
              </span>
              <div className="grid grid-cols-4 gap-1 rounded border border-[#D6D1C7] bg-[#FAF9F6] p-1">
                {CONTINGENCY_OPTIONS.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setContingencyPct(pct)}
                    className={`rounded-xs py-2 text-xs font-semibold tabular-nums transition-colors ${
                      contingencyPct === pct
                        ? "bg-[#102A43] text-white"
                        : "text-[#486581] hover:text-[#102A43]"
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 06. Common Add-Ons */}
          {config.addons.length > 0 && (
            <>
              <hr className="border-[#EDEAE3]" />
              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.1em] text-[#102A43]">
                  06 · Common Add-Ons &amp; Prep Work
                </span>
                <div className="space-y-2">
                  {config.addons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    const rateText =
                      addon.pricingType === "per_unit"
                        ? `+${formatUnitPrice(addon.low)}–${formatUnitPrice(addon.high)}/${config.unitSingular}`
                        : `+${formatCurrency(addon.low)}–${formatCurrency(addon.high)}`;
                    return (
                      <label
                        key={addon.id}
                        className={`flex cursor-pointer items-start justify-between gap-3 rounded border p-3 transition-colors ${
                          checked
                            ? "border-[#1B5E4A] bg-[#F4F8F6]"
                            : "border-[#E5E1D8] bg-white hover:border-[#9FB3C8]"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-0.5 h-4 w-4 rounded-xs border-[#9FB3C8] accent-[#1B5E4A]"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#102A43]">
                              {addon.label}
                            </span>
                            <span className="block text-xs text-[#627D98]">
                              {addon.description}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-[#334E68] tabular-nums">
                          {rateText}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT COLUMN: WARM ARCHITECTURAL ESTIMATE LEDGER (MATCHES SITE THEME) */}
        <aside
          id="estimate-receipt"
          className="rounded-xs border border-[#D8D3C8] border-t-[3px] border-t-[#C84B17] bg-white p-6 text-[#0F2537] shadow-sm lg:sticky lg:top-24 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-[#EAE6DD] pb-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C84B17]">
              Arenzovia 2027 Estimate Ledger
            </span>
            <span className="rounded-xs border border-[#E2DDD5] bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-semibold text-[#334E68]">
              {isDiy ? "DIY Materials" : "Pro Installed"}
            </span>
          </div>

          {/* Builder-Branded Print Header (Visible when filled) */}
          {(builderCompany.trim() || clientName.trim()) && (
            <div className="mt-4 border border-[#E2DDD5] bg-[#FAF8F5] p-3 text-xs">
              {builderCompany.trim() && (
                <p className="font-bold text-[#0F2537]">
                  Prepared by: {builderCompany.trim()}
                  {builderContact.trim() ? ` · ${builderContact.trim()}` : ""}
                </p>
              )}
              {clientName.trim() && (
                <p className="mt-0.5 text-[#486581]">Prepared for: {clientName.trim()}</p>
              )}
            </div>
          )}

          <div className="mt-4 rounded-xs border border-[#EAE6DD] bg-[#FAF8F5] p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#627D98]">
              Estimated Total Range
            </p>
            <div className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#0F2537] tabular-nums sm:text-[34px] sm:leading-tight">
              {formatCurrency(estimate.totalLow)} – {formatCurrency(estimate.totalHigh)}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#334E68]">
              <span>
                Most likely:{" "}
                <strong className="font-bold text-[#C84B17] tabular-nums">
                  {formatCurrency(estimate.midpoint)}
                </strong>
              </span>
              <span>
                Unit rate:{" "}
                <strong className="font-bold text-[#0F2537] tabular-nums">
                  {formatUnitPrice(estimate.perUnitLow)}–{formatUnitPrice(estimate.perUnitHigh)}/
                  {config.unitSingular}
                </strong>
              </span>
            </div>
          </div>

          {/* National Average Comparison */}
          <div className="mt-4 flex items-center justify-between border-y border-[#EAE6DD] py-2.5 text-xs">
            <span className="text-[#486581]">vs. 2027 US National Baseline</span>
            <span
              className={`font-bold tabular-nums ${
                estimate.vsNationalPct <= 0 ? "text-[#1B5E4A]" : "text-[#C84B17]"
              }`}
            >
              {estimate.vsNationalPct > 0
                ? `+${estimate.vsNationalPct}% above baseline`
                : estimate.vsNationalPct < 0
                ? `${estimate.vsNationalPct}% below baseline`
                : "At US baseline"}
            </span>
          </div>

          {/* Material vs Labor Split Bar */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#334E68]">
              <span>Materials ({Math.round(estimate.effectiveMaterialPct * 100)}%)</span>
              <span>Labor ({Math.round(estimate.effectiveLaborPct * 100)}%)</span>
            </div>
            <div className="flex h-2.5 w-full overflow-hidden rounded-xs bg-[#EAE6DD]">
              <div
                className="bg-[#1B5E4A] transition-all duration-300"
                style={{ width: `${Math.round(estimate.effectiveMaterialPct * 100)}%` }}
              />
              <div
                className="bg-[#C84B17] transition-all duration-300"
                style={{ width: `${Math.round(estimate.effectiveLaborPct * 100)}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#627D98] tabular-nums">
              <span>
                {formatCurrency(estimate.materialShareLow)}–
                {formatCurrency(estimate.materialShareHigh)}
              </span>
              <span>
                {isDiy
                  ? "$0 (DIY labor)"
                  : `${formatCurrency(estimate.laborShareLow)}–${formatCurrency(
                      estimate.laborShareHigh
                    )}`}
              </span>
            </div>
          </div>

          {/* Itemized Ledger Lines */}
          <div className="mt-5 space-y-2.5 border-t border-[#EAE6DD] pt-4 text-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-bold text-[#0F2537]">{estimate.material.label}</span>
                <span className="block text-[11px] text-[#627D98]">
                  {size.toLocaleString()} {config.unitLabel} · {locationLabel}
                </span>
              </div>
              <span className="shrink-0 font-bold text-[#0F2537] tabular-nums">
                {formatCurrency(estimate.baseLow)}–{formatCurrency(estimate.baseHigh)}
              </span>
            </div>

            {estimate.addons.map((addon) => (
              <div key={addon.id} className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[#334E68]">{addon.label}</span>
                  <span className="block text-[11px] text-[#627D98]">{addon.formula}</span>
                </div>
                <span className="shrink-0 font-medium text-[#334E68] tabular-nums">
                  {formatCurrency(addon.low)}–{formatCurrency(addon.high)}
                </span>
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-[#EAE6DD] pt-2.5 text-[#334E68]">
              <span>Project Subtotal</span>
              <span className="font-semibold tabular-nums">
                {formatCurrency(estimate.subtotalLow)}–{formatCurrency(estimate.subtotalHigh)}
              </span>
            </div>

            {contingencyPct > 0 && (
              <div className="flex items-center justify-between text-[#B45309]">
                <span>Contingency Reserve (+{contingencyPct}%)</span>
                <span className="font-semibold tabular-nums">
                  +{formatCurrency(estimate.contingencyLow)}–
                  {formatCurrency(estimate.contingencyHigh)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#0F2537]/20 pt-3 text-sm font-bold text-[#0F2537]">
              <span>Estimated Total</span>
              <span className="font-serif text-base text-[#C84B17] tabular-nums">
                {formatCurrency(estimate.totalLow)} – {formatCurrency(estimate.totalHigh)}
              </span>
            </div>
          </div>

          {/* DIY vs Pro Comparison Note */}
          <div className="mt-4 border-l-2 border-[#1B5E4A] bg-[#F4F8F6] px-3.5 py-2.5 text-xs text-[#334E68]">
            {isDiy ? (
              <p>
                Estimated DIY savings vs. pro installation:{" "}
                <strong className="font-bold text-[#1B5E4A] tabular-nums">
                  ~{formatCurrency(estimate.diySavingsMidpoint)}
                </strong>{" "}
                (Pro midpoint: {formatCurrency(estimate.proMidpoint)}).
              </p>
            ) : (
              <p>
                DIY materials-only midpoint:{" "}
                <strong className="font-bold text-[#0F2537] tabular-nums">
                  ~{formatCurrency(estimate.diyMidpoint)}
                </strong>{" "}
                (potential labor savings: ~{formatCurrency(estimate.diySavingsMidpoint)}).
              </p>
            )}
          </div>

          {/* Utility Actions */}
          <div className="no-print mt-5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#0F2537] transition-colors hover:border-[#0F2537] hover:bg-white"
            >
              {copied ? "Copied Ledger" : "Copy Summary"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center rounded-xs bg-[#C84B17] px-3 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#A93D10]"
            >
              Print Estimate
            </button>
          </div>

          {/* Calculator-to-Classifieds Bridge CTA */}
          <div className="no-print mt-3 space-y-2 border-t border-[#EAE6DD] pt-3">
            <button
              type="button"
              onClick={() => {
                setRoutedPros(null);
                setShowQuoteModal(true);
              }}
              className="flex w-full items-center justify-center rounded-xs bg-[#0F2537] px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#1B5E4A]"
            >
              Send estimate to 3 local pros
            </button>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/classifieds/post/?type=job_request&category=${encodeURIComponent(
                  config.slug
                )}&state=${encodeURIComponent(
                  locationMode === "state" ? activeState.slug : "texas"
                )}&size=${encodeURIComponent(
                  `${size.toLocaleString()} ${config.unitLabel}`
                )}&material=${encodeURIComponent(
                  estimate.material.label
                )}&location=${encodeURIComponent(locationLabel)}&low=${estimate.totalLow}&high=${
                  estimate.totalHigh
                }`}
                className="flex items-center justify-center rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-2 text-[11px] font-bold text-[#0F2537] transition-colors hover:border-[#C84B17] hover:text-[#C84B17]"
              >
                Post Local Job Ad
              </Link>
              <Link
                href="/compare-contractor-quotes/"
                className="flex items-center justify-center rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-2 text-[11px] font-bold text-[#0F2537] transition-colors hover:border-[#1B5E4A] hover:text-[#1B5E4A]"
              >
                Compare 3 Quotes
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowBranding((v) => !v)}
                className="rounded-xs border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-2 text-[11px] font-semibold text-[#486581] transition-colors hover:border-[#0F2537] hover:text-[#0F2537]"
              >
                {showBranding ? "Hide Builder Info" : "Brand for Client"}
              </button>
              <button
                type="button"
                onClick={() => setShowEmbedModal(true)}
                className="rounded-xs border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-2 text-[11px] font-semibold text-[#486581] transition-colors hover:border-[#0F2537] hover:text-[#0F2537]"
              >
                Embed on Your Site
              </button>
            </div>

            {showBranding && (
              <div className="space-y-2 border border-[#E2DDD5] bg-[#FAF8F5] p-3">
                <input
                  type="text"
                  value={builderCompany}
                  onChange={(e) => setBuilderCompany(e.target.value)}
                  placeholder="Builder / Company Name"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs text-[#0F2537] placeholder:text-[#9CA3AF] focus:border-[#C84B17] focus:outline-none"
                />
                <input
                  type="text"
                  value={builderContact}
                  onChange={(e) => setBuilderContact(e.target.value)}
                  placeholder="Phone or Website"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs text-[#0F2537] placeholder:text-[#9CA3AF] focus:border-[#C84B17] focus:outline-none"
                />
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Prepared For (Client Name)"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs text-[#0F2537] placeholder:text-[#9CA3AF] focus:border-[#C84B17] focus:outline-none"
                />
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* 1-CLICK "GET 3 LOCAL QUOTES" BROADCAST MODAL */}
      {showQuoteModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4"
        >
          <div className="w-full max-w-lg rounded-xs border border-[#111827] border-t-[3px] border-t-[#C84B17] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6DD] pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
                  1-Click Multi-Bid Broadcast
                </span>
                <h3
                  id="quote-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#111827]"
                >
                  Send Your 2027 Estimate to 3 Local Pros
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowQuoteModal(false)}
                className="rounded-xs border border-[#D8D3C8] px-2.5 py-1 text-xs font-bold text-[#4B5563]"
              >
                Close
              </button>
            </div>

            <div className="mt-3 border-l-2 border-[#111827] bg-[#FAF8F5] p-3 text-xs text-[#111827]">
              <strong>{config.shortTitle}:</strong> {size.toLocaleString()} {config.unitLabel} ·{" "}
              {estimate.material.label} · {locationLabel} ({formatCurrency(estimate.totalLow)}–
              {formatCurrency(estimate.totalHigh)})
            </div>

            {routedPros ? (
              <div className="mt-4 space-y-2 border border-[#1B5E4A] bg-[#F4F8F6] p-4 text-xs text-[#111827]">
                <strong className="block font-bold text-[#1B5E4A]">
                  Estimate Routed to {routedPros.length} Local Contractors:
                </strong>
                <ul className="list-disc pl-4">
                  {routedPros.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <form onSubmit={handleBroadcastQuotes} className="mt-4 space-y-3">
                <input
                  required
                  type="text"
                  value={quoteName}
                  onChange={(e) => setQuoteName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827]"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="email"
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="Your Email"
                    className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827]"
                  />
                  <input
                    type="text"
                    maxLength={5}
                    value={quoteZip}
                    onChange={(e) => setQuoteZip(e.target.value)}
                    placeholder="US ZIP Code"
                    className="rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#111827]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xs bg-[#C84B17] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
                >
                  Broadcast to 3 Local Pros
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* EMBED CALCULATOR MODAL FOR BUILDERS & CONTRACTORS */}
      {showEmbedModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="embed-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4"
        >
          <div className="w-full max-w-xl rounded-xs border border-[#111827] border-t-[3px] border-t-[#C84B17] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6DD] pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
                  Free Contractor Widget
                </span>
                <h3
                  id="embed-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#111827]"
                >
                  Embed {config.shortTitle} Calculator on Your Site
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEmbedModal(false)}
                className="rounded-xs border border-[#D8D3C8] px-2.5 py-1 text-xs font-bold text-[#4B5563] hover:border-[#111827] hover:text-[#111827]"
              >
                Close
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
              Copy and paste this snippet into your WordPress, Wix, Squarespace, or custom HTML
              website to give your visitors an interactive 2027 cost calculator for free.
            </p>
            <textarea
              readOnly
              rows={4}
              value={embedSnippet}
              className="mt-3 w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] p-3 font-mono text-xs text-[#111827] focus:outline-none"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={handleCopyEmbed}
                className="rounded-xs bg-[#C84B17] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#A93D10]"
              >
                {embedCopied ? "Copied Embed Code" : "Copy Embed Code"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE STICKY BOTTOM LIVE-TOTAL BAR */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#D4A039] bg-[#102A43]/98 px-4 py-3 text-white shadow-2xl backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D4A039]">
              2027 Estimate Ledger ({isDiy ? "DIY" : "Pro"})
            </span>
            <span className="font-serif text-lg font-semibold tabular-nums">
              {formatCurrency(estimate.totalLow)} – {formatCurrency(estimate.totalHigh)}
            </span>
          </div>
          <a
            href="#estimate-receipt"
            className="shrink-0 rounded bg-[#D4A039] px-3.5 py-2 text-xs font-bold text-[#102A43]"
          >
            View Ledger
          </a>
        </div>
      </div>
    </section>
  );
}
