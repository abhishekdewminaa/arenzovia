import type { BlogPost } from "@/types/blog";

import roofCost2027 from "./blog/how-much-does-a-new-roof-cost-in-2027";
import compareQuotes from "./blog/how-to-compare-3-contractor-quotes-without-getting-overcharged";
import diyVsPro from "./blog/diy-vs-hiring-a-pro-where-us-homeowners-actually-save";
import kitchenBudget2027 from "./blog/kitchen-remodel-budget-guide-2027-refresh-vs-full-rebuild";
import bathroomCost2027 from "./blog/bathroom-remodel-cost-2027";
import hvacCost2027 from "./blog/hvac-replacement-cost-2027-heat-pump-vs-furnace";
import fenceCost2027 from "./blog/fence-installation-cost-per-foot-2027";
import paintingCost2027 from "./blog/interior-painting-cost-2027";
import deckCost2027 from "./blog/deck-building-cost-2027";
import contingencyGuide from "./blog/home-renovation-contingency-budget-guide";

export const SEED_BLOG_POSTS: BlogPost[] = [
  roofCost2027,
  compareQuotes,
  diyVsPro,
  kitchenBudget2027,
  bathroomCost2027,
  hvacCost2027,
  fenceCost2027,
  paintingCost2027,
  deckCost2027,
  contingencyGuide,
];

export function getSeedBlogPostBySlug(slug: string): BlogPost | undefined {
  return SEED_BLOG_POSTS.find((p) => p.slug === slug);
}
