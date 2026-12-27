export type CalculatorCategory = "Exterior" | "Interior" | "Systems";

export type PricingMode = "per_unit" | "project_tier";

export interface MaterialOption {
  id: string;
  label: string;
  shortSpec: string;
  /** Installed cost per unit (sq ft, linear ft, window, etc.) or flat project cost if pricingMode === 'project_tier' */
  low: number;
  high: number;
  /** Lifespan or typical project timeline shown inside the pill badge & reference table */
  lifespanOrTimeline: string;
  /** Brief description for the reference table */
  scopeNote: string;
  /** Optional DIY feasibility note */
  diyFriendly?: boolean;
}

export interface AddonOption {
  id: string;
  label: string;
  description: string;
  pricingType: "flat" | "per_unit";
  low: number;
  high: number;
  defaultEnabled?: boolean;
}

export interface CostFactor {
  title: string;
  detail: string;
}

export interface WorkedExample {
  title: string;
  location: string;
  specs: string;
  lineItems: { label: string; range: string }[];
  totalRange: string;
  takeaway: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CalculatorConfig {
  slug: string;
  title: string;
  shortTitle: string;
  category: CalculatorCategory;
  metaDescription: string;
  intro: string;
  pricingMode: PricingMode;
  unitLabel: string;
  unitSingular: string;
  sizeInputLabel: string;
  sizeHelperText?: string;
  defaultSize: number;
  minSize: number;
  maxSize: number;
  sizeStep: number;
  sizePresets: { label: string; value: number }[];
  /** Typical share of installed cost attributable to labor (0.0 - 1.0) */
  laborSharePct: number;
  /** Typical share of installed cost a DIYer pays for materials + tools/supplies (0.0 - 1.0) */
  diyCostPct: number;
  diyNote: string;
  typicalTimeline: string;
  typicalTotalSummary: string;
  avgUnitSummary: string;
  diySavingsSummary: string;
  /** National baseline midpoint for the default configuration (used for comparison pill) */
  nationalAverageMidpoint: number;
  materials: MaterialOption[];
  defaultMaterialId: string;
  addons: AddonOption[];
  costFactors: CostFactor[];
  hiddenCosts: string[];
  workedExample: WorkedExample;
  faqs: FAQItem[];
  relatedSlugs: string[];
}

export type RegionTierId =
  | "high-coastal"
  | "west-mountain"
  | "national-avg"
  | "lower-midwest-south"
  | "rural-us";

export interface RegionTier {
  id: RegionTierId;
  label: string;
  examples: string;
  multiplier: number;
  deltaLabel: string;
}

export interface StatePricingData {
  slug: string;
  name: string;
  abbr: string;
  regionTierId: RegionTierId;
  multiplier: number;
  exampleCity: string;
  permitRange: string;
  climateCodeNote: string;
}
