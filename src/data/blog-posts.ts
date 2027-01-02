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
import metalVsAsphalt from "./blog/metal-roof-vs-asphalt-shingles-cost-2027";
import roofRepairVsReplace from "./blog/roof-repair-vs-replacement-cost-guide";
import roofingSquare from "./blog/roofing-square-cost-explained-2027";
import smallKitchen from "./blog/small-kitchen-remodel-cost-2027";
import cabinetRefacing from "./blog/cabinet-refacing-vs-replacement-cost-2027";
import walkInShower from "./blog/walk-in-shower-conversion-cost-2027";
import countertopCost from "./blog/countertop-cost-per-sq-ft-2027";
import acUnitSize from "./blog/what-size-ac-unit-do-i-need-tonnage-guide";
import miniSplitCost from "./blog/ductless-mini-split-cost-2027";
import waterHeaterCost from "./blog/water-heater-replacement-cost-2027";
import sidingComparison from "./blog/vinyl-siding-vs-fiber-cement-cost-2027";
import windowCost from "./blog/window-replacement-cost-2027";
import drivewayCost from "./blog/driveway-replacement-cost-2027-asphalt-vs-concrete";
import flooringCost from "./blog/flooring-replacement-cost-2027-lvp-vs-hardwood";
import permitCosts from "./blog/home-remodeling-permit-costs-guide-2027";
import roof1500vs2000 from "./blog/cost-to-replace-1500-vs-2000-sq-ft-roof-2027";
import is15000RoofFair from "./blog/is-a-15000-roof-quote-fair-2027";
import roofTearOffDecking from "./blog/roof-tear-off-and-plywood-decking-replacement-cost-2027";
import standingSeamCost from "./blog/standing-seam-metal-roof-cost-2027";
import roofUnderlaymentCost from "./blog/roof-underlayment-replacement-cost-2027";
import replace10Windows from "./blog/cost-to-replace-10-windows-in-2027";
import vinylVsFiberglassWindows from "./blog/vinyl-vs-fiberglass-vs-wood-replacement-windows-cost-2027";
import windowStylesCost from "./blog/double-hung-vs-casement-vs-bay-window-cost-2027";
import ac2000SqFtCost from "./blog/ac-replacement-cost-for-2000-sq-ft-house-2027";
import is12000HvacFair from "./blog/is-a-12000-hvac-quote-fair-2027";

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
  metalVsAsphalt,
  roofRepairVsReplace,
  roofingSquare,
  smallKitchen,
  cabinetRefacing,
  walkInShower,
  countertopCost,
  acUnitSize,
  miniSplitCost,
  waterHeaterCost,
  sidingComparison,
  windowCost,
  drivewayCost,
  flooringCost,
  permitCosts,
  roof1500vs2000,
  is15000RoofFair,
  roofTearOffDecking,
  standingSeamCost,
  roofUnderlaymentCost,
  replace10Windows,
  vinylVsFiberglassWindows,
  windowStylesCost,
  ac2000SqFtCost,
  is12000HvacFair,
];

export function getSeedBlogPostBySlug(slug: string): BlogPost | undefined {
  return SEED_BLOG_POSTS.find((p) => p.slug === slug);
}
