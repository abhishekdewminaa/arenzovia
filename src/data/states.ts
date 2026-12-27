import { RegionTier, StatePricingData } from "@/types/calculator";

export const REGION_TIERS: RegionTier[] = [
  {
    id: "high-coastal",
    label: "High-Cost Coastal / Northeast",
    examples: "NYC, San Francisco, Boston, DC, NJ, Coastal CA",
    multiplier: 1.3,
    deltaLabel: "+30%",
  },
  {
    id: "west-mountain",
    label: "West / Mountain Metro",
    examples: "Denver, Seattle, Portland, Los Angeles, San Diego",
    multiplier: 1.15,
    deltaLabel: "+15%",
  },
  {
    id: "national-avg",
    label: "National Average / Major Midwest & Sunbelt",
    examples: "Chicago, Atlanta, Charlotte, Minneapolis, Dallas",
    multiplier: 1.0,
    deltaLabel: "Baseline",
  },
  {
    id: "lower-midwest-south",
    label: "Lower-Cost Midwest & South",
    examples: "Ohio, Indiana, Kentucky, Florida (non-Miami), Alabama",
    multiplier: 0.9,
    deltaLabel: "-10%",
  },
  {
    id: "rural-us",
    label: "Rural / Small-Town US",
    examples: "Rural counties nationwide",
    multiplier: 0.8,
    deltaLabel: "-20%",
  },
];

export const US_STATES: StatePricingData[] = [
  { slug: "alabama", name: "Alabama", abbr: "AL", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Birmingham", permitRange: "$75–$350", climateCodeNote: "High humidity and Gulf Coast wind-zone requirements in southern counties." },
  { slug: "alaska", name: "Alaska", abbr: "AK", regionTierId: "high-coastal", multiplier: 1.3, exampleCity: "Anchorage", permitRange: "$150–$600", climateCodeNote: "Extreme snow-load framing, high R-value insulation, and higher freight costs." },
  { slug: "arizona", name: "Arizona", abbr: "AZ", regionTierId: "national-avg", multiplier: 1.0, exampleCity: "Phoenix", permitRange: "$100–$450", climateCodeNote: "Intense UV exposure favors heat-reflective roofing, stucco, and high-SEER2 HVAC." },
  { slug: "arkansas", name: "Arkansas", abbr: "AR", regionTierId: "rural-us", multiplier: 0.85, exampleCity: "Little Rock", permitRange: "$50–$250", climateCodeNote: "Lower labor rates statewide; hail-resistant exterior materials recommended." },
  { slug: "california", name: "California", abbr: "CA", regionTierId: "high-coastal", multiplier: 1.3, exampleCity: "Los Angeles", permitRange: "$300–$1,200", climateCodeNote: "Title 24 energy compliance, cool-roof rules, seismic strapping, and strict permitting." },
  { slug: "colorado", name: "Colorado", abbr: "CO", regionTierId: "west-mountain", multiplier: 1.15, exampleCity: "Denver", permitRange: "$150–$600", climateCodeNote: "Front Range hail-impact ratings (Class 4) and mountain snow-load codes." },
  { slug: "connecticut", name: "Connecticut", abbr: "CT", regionTierId: "high-coastal", multiplier: 1.25, exampleCity: "Hartford", permitRange: "$150–$600", climateCodeNote: "Northeast labor rates, ice-and-water shield mandates, and older housing stock." },
  { slug: "delaware", name: "Delaware", abbr: "DE", regionTierId: "national-avg", multiplier: 1.05, exampleCity: "Wilmington", permitRange: "$100–$400", climateCodeNote: "Coastal wind-uplift standards near Sussex County beaches; no state sales tax on materials." },
  { slug: "florida", name: "Florida", abbr: "FL", regionTierId: "lower-midwest-south", multiplier: 0.95, exampleCity: "Tampa", permitRange: "$150–$650", climateCodeNote: "Strict Florida Building Code wind-mitigation and impact-window standards (especially Miami-Dade)." },
  { slug: "georgia", name: "Georgia", abbr: "GA", regionTierId: "national-avg", multiplier: 1.0, exampleCity: "Atlanta", permitRange: "$100–$400", climateCodeNote: "Competitive Atlanta metro labor pool; humidity control is key for HVAC and basements." },
  { slug: "hawaii", name: "Hawaii", abbr: "HI", regionTierId: "high-coastal", multiplier: 1.35, exampleCity: "Honolulu", permitRange: "$250–$900", climateCodeNote: "Island shipping surcharges, salt-air corrosion-resistant fasteners, and solar mandates." },
  { slug: "idaho", name: "Idaho", abbr: "ID", regionTierId: "national-avg", multiplier: 1.0, exampleCity: "Boise", permitRange: "$100–$400", climateCodeNote: "Rapid Treasure Valley growth keeps skilled trades busy; freeze-thaw concrete specs apply." },
  { slug: "illinois", name: "Illinois", abbr: "IL", regionTierId: "national-avg", multiplier: 1.05, exampleCity: "Chicago", permitRange: "$150–$600", climateCodeNote: "Higher union labor costs in Chicagoland vs. lower downstate rates; cold-climate HVAC sizing." },
  { slug: "indiana", name: "Indiana", abbr: "IN", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Indianapolis", permitRange: "$75–$300", climateCodeNote: "Affordable Midwest labor market; ice-dam protection and basement waterproofing common." },
  { slug: "iowa", name: "Iowa", abbr: "IA", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Des Moines", permitRange: "$75–$300", climateCodeNote: "Severe winter frost-line footing depths (42+ in) for decks and fences." },
  { slug: "kansas", name: "Kansas", abbr: "KS", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Wichita", permitRange: "$75–$300", climateCodeNote: "High wind and hail exposure makes Class 4 shingles and sturdy fence posts popular." },
  { slug: "kentucky", name: "Kentucky", abbr: "KY", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Louisville", permitRange: "$75–$300", climateCodeNote: "Competitive regional contractor pricing; clay soil grading affects driveways and drainage." },
  { slug: "louisiana", name: "Louisiana", abbr: "LA", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "New Orleans", permitRange: "$100–$450", climateCodeNote: "Fortified Roof standards for insurance discounts, flood-zone considerations, and high humidity." },
  { slug: "maine", name: "Maine", abbr: "ME", regionTierId: "west-mountain", multiplier: 1.1, exampleCity: "Portland", permitRange: "$100–$450", climateCodeNote: "Heavy snow loads, metal roofing popularity, and cold-climate heat pump rebates." },
  { slug: "maryland", name: "Maryland", abbr: "MD", regionTierId: "west-mountain", multiplier: 1.15, exampleCity: "Baltimore", permitRange: "$150–$550", climateCodeNote: "DC-metro suburbs trend higher in labor cost; strict MHIC contractor licensing." },
  { slug: "massachusetts", name: "Massachusetts", abbr: "MA", regionTierId: "high-coastal", multiplier: 1.3, exampleCity: "Boston", permitRange: "$200–$850", climateCodeNote: "High Northeast labor rates, strict stretch energy codes, and generous Mass Save HVAC rebates." },
  { slug: "michigan", name: "Michigan", abbr: "MI", regionTierId: "lower-midwest-south", multiplier: 0.95, exampleCity: "Detroit", permitRange: "$100–$400", climateCodeNote: "Freeze-thaw cycles drive high demand for architectural roofs, ice shield, and insulated siding." },
  { slug: "minnesota", name: "Minnesota", abbr: "MN", regionTierId: "national-avg", multiplier: 1.05, exampleCity: "Minneapolis", permitRange: "$150–$500", climateCodeNote: "Deep frost footings, high-efficiency furnaces, and steep winter-ready roof ventilation." },
  { slug: "mississippi", name: "Mississippi", abbr: "MS", regionTierId: "rural-us", multiplier: 0.85, exampleCity: "Jackson", permitRange: "$50–$250", climateCodeNote: "Among the lowest US installation labor costs; coastal counties follow wind-zone codes." },
  { slug: "missouri", name: "Missouri", abbr: "MO", regionTierId: "lower-midwest-south", multiplier: 0.92, exampleCity: "Kansas City", permitRange: "$75–$350", climateCodeNote: "Balanced Midwest pricing; wide seasonal swings require dual heating/cooling efficiency." },
  { slug: "montana", name: "Montana", abbr: "MT", regionTierId: "national-avg", multiplier: 1.05, exampleCity: "Bozeman", permitRange: "$100–$450", climateCodeNote: "Heavy mountain snow loads and tighter skilled-trade availability in resort valleys." },
  { slug: "nebraska", name: "Nebraska", abbr: "NE", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Omaha", permitRange: "$75–$350", climateCodeNote: "Frequent spring hailstorms and deep winter frost lines." },
  { slug: "nevada", name: "Nevada", abbr: "NV", regionTierId: "west-mountain", multiplier: 1.1, exampleCity: "Las Vegas", permitRange: "$150–$550", climateCodeNote: "Desert heat favors tile roofing, high-efficiency AC, and low-maintenance xeriscape fencing." },
  { slug: "new-hampshire", name: "New Hampshire", abbr: "NH", regionTierId: "west-mountain", multiplier: 1.15, exampleCity: "Manchester", permitRange: "$100–$450", climateCodeNote: "No state sales tax on building materials, offset by Northeast labor and snow-load specs." },
  { slug: "new-jersey", name: "New Jersey", abbr: "NJ", regionTierId: "high-coastal", multiplier: 1.3, exampleCity: "Newark", permitRange: "$200–$800", climateCodeNote: "High NYC-metro labor costs, strict municipal inspections, and coastal wind zones." },
  { slug: "new-mexico", name: "New Mexico", abbr: "NM", regionTierId: "lower-midwest-south", multiplier: 0.92, exampleCity: "Albuquerque", permitRange: "$75–$350", climateCodeNote: "Flat-roof TPO/elastomeric systems and swamp-cooler-to-refrigerated-air conversions are common." },
  { slug: "new-york", name: "New York", abbr: "NY", regionTierId: "high-coastal", multiplier: 1.3, exampleCity: "New York City", permitRange: "$250–$1,100", climateCodeNote: "NYC and Long Island carry premium labor and DOB permit fees; upstate runs closer to 1.0x." },
  { slug: "north-carolina", name: "North Carolina", abbr: "NC", regionTierId: "national-avg", multiplier: 1.0, exampleCity: "Charlotte", permitRange: "$100–$400", climateCodeNote: "Fast-growing Sunbelt metros with balanced pricing; coastal counties enforce hurricane straps." },
  { slug: "north-dakota", name: "North Dakota", abbr: "ND", regionTierId: "lower-midwest-south", multiplier: 0.92, exampleCity: "Fargo", permitRange: "$75–$300", climateCodeNote: "Severe cold-climate insulation, triple-pane windows, and shorter exterior construction seasons." },
  { slug: "ohio", name: "Ohio", abbr: "OH", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Columbus", permitRange: "$75–$350", climateCodeNote: "Competitive Midwest labor rates; ice-and-water barrier and sump drainage are standard." },
  { slug: "oklahoma", name: "Oklahoma", abbr: "OK", regionTierId: "lower-midwest-south", multiplier: 0.88, exampleCity: "Oklahoma City", permitRange: "$75–$300", climateCodeNote: "High wind and hail belt makes impact-resistant shingles and reinforced garage/roof framing popular." },
  { slug: "oregon", name: "Oregon", abbr: "OR", regionTierId: "west-mountain", multiplier: 1.15, exampleCity: "Portland", permitRange: "$150–$650", climateCodeNote: "No sales tax on materials; wet Pacific Northwest climate prioritizes moisture barriers and gutters." },
  { slug: "pennsylvania", name: "Pennsylvania", abbr: "PA", regionTierId: "national-avg", multiplier: 1.02, exampleCity: "Philadelphia", permitRange: "$125–$500", climateCodeNote: "Philly suburbs trend higher than Western/Central PA; older rowhomes often require extra prep." },
  { slug: "rhode-island", name: "Rhode Island", abbr: "RI", regionTierId: "high-coastal", multiplier: 1.25, exampleCity: "Providence", permitRange: "$150–$600", climateCodeNote: "Coastal wind-load rules and higher Northeast trade rates." },
  { slug: "south-carolina", name: "South Carolina", abbr: "SC", regionTierId: "lower-midwest-south", multiplier: 0.92, exampleCity: "Charleston", permitRange: "$100–$400", climateCodeNote: "Coastal wind-zone codes around Charleston/Myrtle Beach; humidity-rated exterior finishes." },
  { slug: "south-dakota", name: "South Dakota", abbr: "SD", regionTierId: "lower-midwest-south", multiplier: 0.9, exampleCity: "Sioux Falls", permitRange: "$75–$300", climateCodeNote: "Lower labor overhead; heavy winter frost depth and hail-resistant roofing." },
  { slug: "tennessee", name: "Tennessee", abbr: "TN", regionTierId: "lower-midwest-south", multiplier: 0.94, exampleCity: "Nashville", permitRange: "$100–$400", climateCodeNote: "Nashville metro runs near national baseline while rural counties sit 10–15% lower." },
  { slug: "texas", name: "Texas", abbr: "TX", regionTierId: "national-avg", multiplier: 0.98, exampleCity: "Dallas", permitRange: "$100–$450", climateCodeNote: "Competitive statewide labor; hail-prone North Texas roofs and high-tonnage AC systems dominate." },
  { slug: "utah", name: "Utah", abbr: "UT", regionTierId: "national-avg", multiplier: 1.02, exampleCity: "Salt Lake City", permitRange: "$125–$450", climateCodeNote: "Snow loads along the Wasatch Front and dry-climate wood/composite deck considerations." },
  { slug: "vermont", name: "Vermont", abbr: "VT", regionTierId: "west-mountain", multiplier: 1.12, exampleCity: "Burlington", permitRange: "$100–$450", climateCodeNote: "Standing seam metal roofs and cold-climate heat pumps are widely adopted." },
  { slug: "virginia", name: "Virginia", abbr: "VA", regionTierId: "national-avg", multiplier: 1.05, exampleCity: "Richmond", permitRange: "$125–$500", climateCodeNote: "Northern Virginia (DC metro) trends ~1.25x while Central/Southern VA stays near 0.95x." },
  { slug: "washington", name: "Washington", abbr: "WA", regionTierId: "west-mountain", multiplier: 1.2, exampleCity: "Seattle", permitRange: "$200–$750", climateCodeNote: "High Seattle-area labor rates, strict Washington energy code, and rain-screen exterior details." },
  { slug: "west-virginia", name: "West Virginia", abbr: "WV", regionTierId: "rural-us", multiplier: 0.85, exampleCity: "Charleston", permitRange: "$50–$250", climateCodeNote: "Lower labor rates; sloped terrain can add site-access costs for heavy equipment." },
  { slug: "wisconsin", name: "Wisconsin", abbr: "WI", regionTierId: "lower-midwest-south", multiplier: 0.96, exampleCity: "Milwaukee", permitRange: "$100–$400", climateCodeNote: "Heavy winter snow-load specs, ice-dam membranes, and high-AFUE gas furnaces." },
  { slug: "wyoming", name: "Wyoming", abbr: "WY", regionTierId: "lower-midwest-south", multiplier: 0.95, exampleCity: "Cheyenne", permitRange: "$75–$350", climateCodeNote: "High sustained wind ratings for roofing and fencing; short warm-weather build window." },
];

export function getStateBySlug(slug: string): StatePricingData | undefined {
  return US_STATES.find((s) => s.slug === slug);
}

export function getRegionTierById(id: string): RegionTier {
  return REGION_TIERS.find((r) => r.id === id) ?? REGION_TIERS[2];
}
