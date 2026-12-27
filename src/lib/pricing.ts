import { CalculatorConfig, MaterialOption } from "@/types/calculator";

export interface EstimateInput {
  config: CalculatorConfig;
  size: number;
  materialId: string;
  regionMultiplier: number;
  selectedAddonIds: string[];
  isDiy: boolean;
  contingencyPct: number; // 0, 10, 15, 20
}

export interface AddonBreakdownItem {
  id: string;
  label: string;
  low: number;
  high: number;
  formula: string;
}

export interface EstimateResult {
  material: MaterialOption;
  baseLow: number;
  baseHigh: number;
  materialShareLow: number;
  materialShareHigh: number;
  laborShareLow: number;
  laborShareHigh: number;
  addons: AddonBreakdownItem[];
  addonsLow: number;
  addonsHigh: number;
  subtotalLow: number;
  subtotalHigh: number;
  contingencyLow: number;
  contingencyHigh: number;
  totalLow: number;
  totalHigh: number;
  midpoint: number;
  perUnitLow: number;
  perUnitHigh: number;
  proMidpoint: number;
  diyMidpoint: number;
  diySavingsMidpoint: number;
  vsNationalPct: number;
  effectiveLaborPct: number;
  effectiveMaterialPct: number;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatUnitPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 25 ? 2 : 0,
    maximumFractionDigits: value < 25 ? 2 : 0,
  }).format(value);
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const { config, size, materialId, regionMultiplier, selectedAddonIds, isDiy, contingencyPct } =
    input;

  const safeSize = Math.max(config.minSize, Math.min(config.maxSize, size || config.defaultSize));
  const material =
    config.materials.find((m) => m.id === materialId) ??
    config.materials.find((m) => m.id === config.defaultMaterialId) ??
    config.materials[0];

  // For per_unit calculators, multiply unit rate by size.
  // For project_tier calculators, scale smoothly relative to defaultSize (dampened so small/large rooms stay realistic).
  let rawBaseLow: number;
  let rawBaseHigh: number;

  if (config.pricingMode === "per_unit") {
    rawBaseLow = safeSize * material.low;
    rawBaseHigh = safeSize * material.high;
  } else {
    const ratio = safeSize / config.defaultSize;
    const dampenedScale = 0.35 + 0.65 * ratio;
    rawBaseLow = material.low * dampenedScale;
    rawBaseHigh = material.high * dampenedScale;
  }

  // Regional multiplier applies strongly to labor and modestly to local material supply.
  const blendedRegionFactor =
    1 + (regionMultiplier - 1) * (isDiy ? 0.35 : 1.0);

  const proBaseLow = rawBaseLow * regionMultiplier;
  const proBaseHigh = rawBaseHigh * regionMultiplier;

  const diyFactor = config.diyCostPct;
  const activeBaseLow = isDiy ? rawBaseLow * diyFactor * blendedRegionFactor : proBaseLow;
  const activeBaseHigh = isDiy ? rawBaseHigh * diyFactor * blendedRegionFactor : proBaseHigh;

  const effectiveLaborPct = isDiy ? 0 : config.laborSharePct;
  const effectiveMaterialPct = 1 - effectiveLaborPct;

  const materialShareLow = activeBaseLow * effectiveMaterialPct;
  const materialShareHigh = activeBaseHigh * effectiveMaterialPct;
  const laborShareLow = activeBaseLow * effectiveLaborPct;
  const laborShareHigh = activeBaseHigh * effectiveLaborPct;

  const addons: AddonBreakdownItem[] = config.addons
    .filter((a) => selectedAddonIds.includes(a.id))
    .map((addon) => {
      const addonScale = isDiy ? 0.65 : 1.0;
      const rawLow = addon.pricingType === "per_unit" ? addon.low * safeSize : addon.low;
      const rawHigh = addon.pricingType === "per_unit" ? addon.high * safeSize : addon.high;
      const low = Math.round(rawLow * regionMultiplier * addonScale);
      const high = Math.round(rawHigh * regionMultiplier * addonScale);
      const formula =
        addon.pricingType === "per_unit"
          ? `${safeSize.toLocaleString()} ${config.unitLabel} × ${formatUnitPrice(addon.low)}–${formatUnitPrice(addon.high)}`
          : `Flat allowance (${formatCurrency(addon.low)}–${formatCurrency(addon.high)} base)`;
      return {
        id: addon.id,
        label: addon.label,
        low,
        high,
        formula,
      };
    });

  const addonsLow = addons.reduce((acc, a) => acc + a.low, 0);
  const addonsHigh = addons.reduce((acc, a) => acc + a.high, 0);

  const subtotalLow = Math.round(activeBaseLow + addonsLow);
  const subtotalHigh = Math.round(activeBaseHigh + addonsHigh);

  const contingencyLow = Math.round(subtotalLow * (contingencyPct / 100));
  const contingencyHigh = Math.round(subtotalHigh * (contingencyPct / 100));

  // Exact Subtotal + Contingency = Total (fixes the Homestery receipt discrepancy!)
  const totalLow = subtotalLow + contingencyLow;
  const totalHigh = subtotalHigh + contingencyHigh;
  const midpoint = Math.round((totalLow + totalHigh) / 2);

  const perUnitLow = safeSize > 0 ? totalLow / safeSize : totalLow;
  const perUnitHigh = safeSize > 0 ? totalHigh / safeSize : totalHigh;

  const proAddonsLow = config.addons
    .filter((a) => selectedAddonIds.includes(a.id))
    .reduce((acc, addon) => {
      const rawLow = addon.pricingType === "per_unit" ? addon.low * safeSize : addon.low;
      return acc + Math.round(rawLow * regionMultiplier);
    }, 0);
  const proAddonsHigh = config.addons
    .filter((a) => selectedAddonIds.includes(a.id))
    .reduce((acc, addon) => {
      const rawHigh = addon.pricingType === "per_unit" ? addon.high * safeSize : addon.high;
      return acc + Math.round(rawHigh * regionMultiplier);
    }, 0);

  const proSubLow = Math.round(proBaseLow + proAddonsLow);
  const proSubHigh = Math.round(proBaseHigh + proAddonsHigh);
  const proTotalLow = proSubLow + Math.round(proSubLow * (contingencyPct / 100));
  const proTotalHigh = proSubHigh + Math.round(proSubHigh * (contingencyPct / 100));
  const proMidpoint = Math.round((proTotalLow + proTotalHigh) / 2);

  const diyAddonsLow = config.addons
    .filter((a) => selectedAddonIds.includes(a.id))
    .reduce((acc, addon) => {
      const rawLow = addon.pricingType === "per_unit" ? addon.low * safeSize : addon.low;
      return acc + Math.round(rawLow * regionMultiplier * 0.65);
    }, 0);
  const diyAddonsHigh = config.addons
    .filter((a) => selectedAddonIds.includes(a.id))
    .reduce((acc, addon) => {
      const rawHigh = addon.pricingType === "per_unit" ? addon.high * safeSize : addon.high;
      return acc + Math.round(rawHigh * regionMultiplier * 0.65);
    }, 0);

  const diyBlend = 1 + (regionMultiplier - 1) * 0.35;
  const diySubLow = Math.round(rawBaseLow * diyFactor * diyBlend + diyAddonsLow);
  const diySubHigh = Math.round(rawBaseHigh * diyFactor * diyBlend + diyAddonsHigh);
  const diyTotalLow = diySubLow + Math.round(diySubLow * (contingencyPct / 100));
  const diyTotalHigh = diySubHigh + Math.round(diySubHigh * (contingencyPct / 100));
  const diyMidpoint = Math.round((diyTotalLow + diyTotalHigh) / 2);

  const diySavingsMidpoint = Math.max(0, proMidpoint - diyMidpoint);

  const vsNationalPct =
    config.nationalAverageMidpoint > 0
      ? Math.round(((midpoint - config.nationalAverageMidpoint) / config.nationalAverageMidpoint) * 100)
      : 0;

  return {
    material,
    baseLow: Math.round(activeBaseLow),
    baseHigh: Math.round(activeBaseHigh),
    materialShareLow: Math.round(materialShareLow),
    materialShareHigh: Math.round(materialShareHigh),
    laborShareLow: Math.round(laborShareLow),
    laborShareHigh: Math.round(laborShareHigh),
    addons,
    addonsLow,
    addonsHigh,
    subtotalLow,
    subtotalHigh,
    contingencyLow,
    contingencyHigh,
    totalLow,
    totalHigh,
    midpoint,
    perUnitLow,
    perUnitHigh,
    proMidpoint,
    diyMidpoint,
    diySavingsMidpoint,
    vsNationalPct,
    effectiveLaborPct,
    effectiveMaterialPct,
  };
}
