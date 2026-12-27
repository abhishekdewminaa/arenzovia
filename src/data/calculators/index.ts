import { CalculatorConfig } from "@/types/calculator";
import { EXTERIOR_CALCULATORS } from "./exterior";
import { INTERIOR_CALCULATORS } from "./interior";
import { SYSTEMS_CALCULATORS } from "./systems";

export const ALL_CALCULATORS: CalculatorConfig[] = [
  ...EXTERIOR_CALCULATORS,
  ...INTERIOR_CALCULATORS,
  ...SYSTEMS_CALCULATORS,
];

export function getCalculatorBySlug(slug: string): CalculatorConfig | undefined {
  return ALL_CALCULATORS.find((c) => c.slug === slug);
}

export function getRelatedCalculators(slugs: string[]): CalculatorConfig[] {
  return slugs
    .map((slug) => getCalculatorBySlug(slug))
    .filter((item): item is CalculatorConfig => Boolean(item));
}
