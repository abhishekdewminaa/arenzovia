import { CalculatorConfig } from "@/types/calculator";

export const SYSTEMS_CALCULATORS: CalculatorConfig[] = [
  {
    slug: "hvac-replacement-cost-calculator",
    title: "HVAC & AC Replacement Cost Calculator (2027 US Prices)",
    shortTitle: "HVAC & AC Replacement",
    category: "Systems",
    metaDescription:
      "Calculate 2027 US HVAC, furnace, central AC, heat pump, and mini-split replacement costs by home size (tonnage), system type, ductwork, and US region.",
    intro:
      "Estimate your 2027 US HVAC, central air conditioner, furnace, or heat pump replacement cost using home square footage (~600 sq ft per ton rule of thumb), system type, and regional labor rates.",
    pricingMode: "project_tier",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Conditioned Home Size (Square Feet)",
    sizeHelperText:
      "Quick sizing rule of thumb: ~600 sq ft per ton (e.g., a 2,000 sq ft home typically needs ~3.5 tons; exact sizing requires a Manual J load calculation).",
    defaultSize: 2000,
    minSize: 800,
    maxSize: 5000,
    sizeStep: 100,
    sizePresets: [
      { label: "1,200 sq ft (~2 ton)", value: 1200 },
      { label: "1,800 sq ft (~3 ton)", value: 1800 },
      { label: "2,000 sq ft (~3.5 ton)", value: 2000 },
      { label: "3,000 sq ft (~5 ton)", value: 3000 },
    ],
    laborSharePct: 0.45,
    diyCostPct: 0.6,
    diyNote:
      "Central HVAC and refrigerant handling legally require EPA Section 608 certification and licensed installation to keep 10-year factory parts warranties valid. Only pre-charged DIY mini-splits are homeowner-installable.",
    typicalTimeline: "1–3 days",
    typicalTotalSummary: "$7,000 – $15,000 (AC + Furnace)",
    avgUnitSummary: "~$3,200 – $4,800 / ton",
    diySavingsSummary: "Pro Required (EPA 608)",
    nationalAverageMidpoint: 11000,
    defaultMaterialId: "ac-furnace-combo",
    materials: [
      {
        id: "gas-furnace",
        label: "Gas Furnace Only",
        shortSpec: "80%–96% AFUE heating",
        low: 2500,
        high: 8000,
        lifespanOrTimeline: "15–20 yrs",
        scopeNote: "Replaces existing forced-air gas furnace using current ductwork.",
        diyFriendly: false,
      },
      {
        id: "central-ac",
        label: "Central AC Only",
        shortSpec: "Condenser + evaporator coil",
        low: 3500,
        high: 9000,
        lifespanOrTimeline: "12–17 yrs",
        scopeNote: "Replaces outdoor AC unit and indoor coil paired with existing air handler.",
        diyFriendly: false,
      },
      {
        id: "ac-furnace-combo",
        label: "Central AC + Gas Furnace Combo",
        shortSpec: "Full matched split system",
        low: 7000,
        high: 15000,
        lifespanOrTimeline: "15–20 yrs",
        scopeNote: "Most cost-effective way to replace both heating and cooling together.",
        diyFriendly: false,
      },
      {
        id: "ducted-heat-pump",
        label: "Ducted Heat Pump",
        shortSpec: "All-electric heating + cooling",
        low: 5000,
        high: 15000,
        lifespanOrTimeline: "14–18 yrs",
        scopeNote: "High-efficiency inverter systems; often qualifies for utility/state rebates.",
        diyFriendly: false,
      },
      {
        id: "mini-split-single",
        label: "Ductless Mini-Split (Single Zone)",
        shortSpec: "1 room / garage / addition",
        low: 2000,
        high: 5000,
        lifespanOrTimeline: "15–20 yrs",
        scopeNote: "Whisper-quiet ductless heating & cooling for one zone.",
        diyFriendly: true,
      },
      {
        id: "mini-split-multi",
        label: "Ductless Mini-Split (Multi-Zone)",
        shortSpec: "2–4 indoor air heads",
        low: 5000,
        high: 20000,
        lifespanOrTimeline: "15–20 yrs",
        scopeNote: "Room-by-room temperature control for homes without existing ductwork.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "ductwork",
        label: "Ductwork Repair / Partial Replacement",
        description: "Seal, insulate, or replace leaky flex/sheet-metal ducts ($1,000–$7,000).",
        pricingType: "flat",
        low: 1000,
        high: 4500,
        defaultEnabled: false,
      },
      {
        id: "smart-thermostat",
        label: "Smart Thermostat Installed",
        description: "Ecobee / Nest learning thermostat with C-wire setup ($150–$350).",
        pricingType: "flat",
        low: 150,
        high: 350,
        defaultEnabled: true,
      },
      {
        id: "permits",
        label: "Mechanical Permit & Inspection",
        description: "Municipal HVAC permit and refrigerant/gas safety check ($100–$500).",
        pricingType: "flat",
        low: 100,
        high: 500,
        defaultEnabled: true,
      },
    ],
    costFactors: [
      {
        title: "System Tonnage & Manual J Sizing",
        detail: "Oversized units short-cycle and leave homes humid; undersized units run nonstop. Always ask for a Manual J load calculation.",
      },
      {
        title: "SEER2 & AFUE Efficiency Tier",
        detail: "Jumping from single-stage 14.3 SEER2 to variable-speed 18+ SEER2 adds $2,500–$5,500 upfront but lowers monthly electric bills.",
      },
      {
        title: "2027 Low-GWP Refrigerant Transition",
        detail: "New A2L refrigerants (R-454B / R-32) require updated safety sensors and matched indoor/outdoor coils.",
      },
      {
        title: "Ductwork Condition & Static Pressure",
        detail: "Leaky or undersized ducts lose 20–30% of conditioned air and can shorten new compressor lifespan.",
      },
      {
        title: "Installation Access",
        detail: "Tight attics, crawlspaces, and rooftop condensers add labor hours compared to an open basement or garage mechanical closet.",
      },
    ],
    hiddenCosts: [
      "Replacing old refrigerant copper line-sets ($450–$1,200).",
      "Upgrading the electrical disconnect whip or 240V breaker for a new heat pump ($350–$900).",
      "Condensate pump, float safety switch, and auxiliary drain pan for attic units ($250–$600).",
      "Sheet-metal plenum transition modifications to fit taller modern coils ($300–$800).",
    ],
    workedExample: {
      title: "2,000 sq ft Home in Dallas, TX — 3.5-Ton AC + Gas Furnace Combo",
      location: "Texas (0.98x Multiplier)",
      specs: "2,000 sq ft (~3.5 tons) · Matched Central AC + Gas Furnace · Smart Thermostat + Permit",
      lineItems: [
        { label: "Central AC + Gas Furnace Combo Installed", range: "$7,000 – $15,000" },
        { label: "Smart Thermostat", range: "$150 – $350" },
        { label: "Mechanical Permit & TX Multiplier (0.98×)", range: "$100 – $500 (−2%)" },
      ],
      totalRange: "$7,105 – $15,533",
      takeaway:
        "Most Dallas homeowners pay ~$10,500–$13,000 for a reliable 15–16 SEER2 matched split system installed in 1–2 days.",
    },
    faqs: [
      {
        question: "How much does a full HVAC replacement cost in 2027?",
        answer:
          "A matched Central AC + Gas Furnace combo averages $7,000–$15,000 in 2027 (up to $20K–$28K for top-tier variable-speed systems or full ductwork replacement).",
      },
      {
        question: "How do I know what size AC or heat pump I need?",
        answer:
          "A quick rule of thumb is 1 ton per ~600 sq ft (so 2,000 sq ft ≈ 3.5 tons), adjusted for climate zone, insulation, and window exposure via a Manual J calculation.",
      },
      {
        question: "Should I replace my furnace and AC at the same time?",
        answer:
          "If both units are over 12–15 years old, replacing them together saves $1,000–$2,500 in overlapping labor and ensures matched airflow efficiency.",
      },
      {
        question: "Are heat pumps worth it compared to gas furnaces?",
        answer:
          "In mild-to-moderate climates (and cold climates with modern inverter heat pumps), heat pumps provide efficient all-electric heating and cooling and often qualify for utility rebates.",
      },
      {
        question: "When is the cheapest time of year to replace an HVAC system?",
        answer:
          "Shoulder seasons—March–April and October–November—typically offer the best contractor availability and 5–15% lower promotional pricing.",
      },
    ],
    relatedSlugs: [
      "water-heater-replacement-cost-calculator",
      "window-replacement-cost-calculator",
      "roof-replacement-cost-calculator",
      "basement-finishing-cost-calculator",
    ],
  },
  {
    slug: "home-lighting-cost-calculator",
    title: "Whole-Home Lighting Cost Calculator (2027 US Prices)",
    shortTitle: "Whole-Home Lighting",
    category: "Systems",
    metaDescription:
      "Calculate 2027 US whole-home lighting upgrade costs for LED conversions, recessed downlights, chandelier/fixture swaps, and smart dimmers.",
    intro:
      "Estimate your 2027 US whole-home lighting upgrade—from an affordable LED conversion to new recessed canless downlights, designer fixtures, and smart dimmers with licensed electrician labor.",
    pricingMode: "project_tier",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Home Area Being Upgraded (Square Feet)",
    sizeHelperText: "Baseline reflects a standard 2,000 sq ft US home (roughly 15–25 fixtures/recessed lights).",
    defaultSize: 2000,
    minSize: 500,
    maxSize: 5000,
    sizeStep: 100,
    sizePresets: [
      { label: "1,000 sq ft", value: 1000 },
      { label: "1,500 sq ft", value: 1500 },
      { label: "2,000 sq ft", value: 2000 },
      { label: "3,000 sq ft", value: 3000 },
    ],
    laborSharePct: 0.52,
    diyCostPct: 0.45,
    diyNote:
      "Swapping existing light fixtures and LED trim kits is a common DIY weekend project saving 45–55%. Cutting new ceiling circuits, wiring 3-way switches, or touching the breaker panel requires a licensed electrician.",
    typicalTimeline: "2–5 days",
    typicalTotalSummary: "$800 – $8,000",
    avgUnitSummary: "$150 – $350 / fixture installed",
    diySavingsSummary: "Save ~45–55% (Swaps)",
    nationalAverageMidpoint: 3000,
    defaultMaterialId: "recessed-package",
    materials: [
      {
        id: "led-retrofit",
        label: "LED Conversion & Trim Retrofit",
        shortSpec: "Swap bulbs, trims & dimmers",
        low: 800,
        high: 2000,
        lifespanOrTimeline: "1–2 days",
        scopeNote: "Convert existing cans and fixtures to high-CRI warm LEDs + LED-rated dimmers.",
        diyFriendly: true,
      },
      {
        id: "recessed-package",
        label: "Recessed LED Downlights + Fixtures",
        shortSpec: "12–18 new LED wafers + key fixtures",
        low: 2000,
        high: 4800,
        lifespanOrTimeline: "2–3 days",
        scopeNote: "Adds modern slim recessed ceiling lighting in kitchen, living room, and halls.",
        diyFriendly: false,
      },
      {
        id: "full-fixture-upgrade",
        label: "Full-Home Designer Fixture Upgrade",
        shortSpec: "Chandeliers, pendants, sconces & fans",
        low: 3500,
        high: 7500,
        lifespanOrTimeline: "3–4 days",
        scopeNote: "Replace all main living, dining, bath, and bedroom fixtures + ceiling fans.",
        diyFriendly: false,
      },
      {
        id: "smart-lighting",
        label: "Smart Whole-Home Lighting System",
        shortSpec: "Lutron Caséta / scene dimmers + LEDs",
        low: 4800,
        high: 9500,
        lifespanOrTimeline: "3–5 days",
        scopeNote: "App/voice-controlled smart dimmers, under-cabinet LEDs, and layered lighting.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "under-cabinet",
        label: "Kitchen Under-Cabinet Hardwired LEDs",
        description: "Warm 3000K dimmable LED tape/bars tied to wall switch ($450–$1,100).",
        pricingType: "flat",
        low: 450,
        high: 1100,
        defaultEnabled: false,
      },
      {
        id: "exterior-security",
        label: "Exterior Coach Lights & Floodlights",
        description: "Upgrade 4–6 outdoor entry, garage, and motion-sensor LEDs ($500–$1,400).",
        pricingType: "flat",
        low: 500,
        high: 1400,
        defaultEnabled: false,
      },
      {
        id: "electrical-permit",
        label: "Electrical Permit (New Circuits)",
        description: "Required when adding new wiring runs or breaker circuits ($100–$350).",
        pricingType: "flat",
        low: 100,
        high: 350,
        defaultEnabled: true,
      },
    ],
    costFactors: [
      {
        title: "Existing Boxes vs. New Wiring Runs",
        detail: "Swapping a fixture on an existing junction box takes 30 minutes, whereas fishing new wire through finished ceilings takes 2–3× longer.",
      },
      {
        title: "Ceiling Height & Attic Access",
        detail: "Open attic access above a single-story ceiling makes recessed lighting installs fast; two-story lower levels require drywall fish holes.",
      },
      {
        title: "Fixture Price Tier",
        detail: "Builder-grade fixtures cost $40–$120 each, while designer chandeliers and pendants easily run $400–$1,500+.",
      },
      {
        title: "Smart Dimmer Ecosystem",
        detail: "Reliable smart switches (like Lutron Caséta) cost $60–$85 per switch before installation labor.",
      },
      {
        title: "Color Temperature & CRI",
        detail: "Choose 2700K–3000K with 90+ CRI for warm, accurate interior colors that elevate paint and wood tones.",
      },
    ],
    hiddenCosts: [
      "Drywall patching and ceiling paint touch-ups if electricians cut access holes ($250–$750).",
      "Upgrading fan-rated ceiling boxes when replacing light fixtures with ceiling fans ($75–$150/box).",
      "Adding neutral wires in older pre-1985 switch boxes for certain smart dimmers.",
      "High-ceiling scaffolding rental for two-story foyer chandeliers ($200–$500).",
    ],
    workedExample: {
      title: "2,000 sq ft Home in Charlotte, NC — Recessed LEDs + Fixture Refresh",
      location: "North Carolina (1.00x National Average)",
      specs: "2,000 sq ft · Recessed LED Package + Key Fixtures · Electrical Permit",
      lineItems: [
        { label: "Recessed LED Downlights + Key Fixtures Installed", range: "$2,000 – $4,800" },
        { label: "Electrical Permit", range: "$100 – $350" },
      ],
      totalRange: "$2,100 – $5,150",
      takeaway:
        "Most homeowners spend ~$3,000–$3,800 for a dramatic whole-home lighting transformation that makes older rooms feel brand new.",
    },
    faqs: [
      {
        question: "How much does a whole-home lighting upgrade cost in 2027?",
        answer:
          "Whole-home lighting upgrades typically range from $800 for an LED conversion to $3,000 for recessed lights + fixture swaps, and up to $8,000+ for designer fixtures and smart dimmers.",
      },
      {
        question: "How much does it cost to install recessed lights per light?",
        answer:
          "Licensed US electricians typically charge $150 to $300 per recessed LED wafer light including materials and wiring, with lower per-light pricing on batches of 8+.",
      },
      {
        question: "How much electricity do LED upgrades save?",
        answer:
          "Replacing incandescent or halogen bulbs with Energy Star LEDs cuts lighting electricity use by 75% to 85% and lasts 15–20 years.",
      },
      {
        question: "What color temperature is best for living spaces?",
        answer:
          "2700K (warm white) is ideal for bedrooms and living rooms; 3000K (soft bright white) works best in kitchens, bathrooms, and home offices.",
      },
      {
        question: "Do I need an electrician to swap light fixtures?",
        answer:
          "Simple 1-for-1 fixture swaps can be DIY if you shut off the breaker and verify with a voltage tester, but hire a licensed electrician for new circuits, heavy chandeliers, or older wiring.",
      },
    ],
    relatedSlugs: [
      "interior-painting-cost-calculator",
      "kitchen-remodel-cost-calculator",
      "basement-finishing-cost-calculator",
      "bathroom-remodel-cost-calculator",
    ],
  },
  {
    slug: "water-heater-replacement-cost-calculator",
    title: "Water Heater Replacement Cost Calculator (2027 US Prices)",
    shortTitle: "Water Heater Replacement",
    category: "Systems",
    metaDescription:
      "Calculate 2027 US water heater replacement costs for electric tank, gas tank, heat pump hybrid, and tankless gas/electric systems.",
    intro:
      "Estimate your 2027 US water heater replacement cost across standard tank, hybrid heat pump, and tankless models. Includes hauling away the old unit, expansion tank, permits, and regional labor rates.",
    pricingMode: "project_tier",
    unitLabel: "gallons / size",
    unitSingular: "gal",
    sizeInputLabel: "Household Tank Equivalent (Gallons)",
    sizeHelperText:
      "Typical sizing: 40 gal (1–2 people), 50 gal (3–4 people), 65–80 gal (5+ people or large soaking tubs).",
    defaultSize: 50,
    minSize: 30,
    maxSize: 80,
    sizeStep: 10,
    sizePresets: [
      { label: "40 gal (1–2 ppl)", value: 40 },
      { label: "50 gal (3–4 ppl)", value: 50 },
      { label: "65 gal (4–5 ppl)", value: 65 },
      { label: "80 gal (5+ ppl)", value: 80 },
    ],
    laborSharePct: 0.42,
    diyCostPct: 0.58,
    diyNote:
      "Electric tank swaps can be DIY-done by experienced homeowners, but gas venting, carbon monoxide safety, and local code inspections make licensed plumbing installation the safest choice.",
    typicalTimeline: "Half day – 1 day",
    typicalTotalSummary: "$1,400 – $4,800",
    avgUnitSummary: "$1,400 – $2,600 (50-gal Tank)",
    diySavingsSummary: "Save ~35–40% (Electric Tank)",
    nationalAverageMidpoint: 2200,
    defaultMaterialId: "gas-tank",
    materials: [
      {
        id: "electric-tank",
        label: "Standard Electric Tank",
        shortSpec: "Lowest upfront, easy install",
        low: 1100,
        high: 2200,
        lifespanOrTimeline: "10–12 yrs",
        scopeNote: "Simple 240V hookup with no exhaust flue required.",
        diyFriendly: true,
      },
      {
        id: "gas-tank",
        label: "Standard Natural Gas Tank",
        shortSpec: "Fast recovery, most common",
        low: 1400,
        high: 2800,
        lifespanOrTimeline: "8–12 yrs",
        scopeNote: "Atmospheric or power-vent gas tank with quick hot-water recovery.",
        diyFriendly: false,
      },
      {
        id: "heat-pump-hybrid",
        label: "Heat Pump Hybrid Tank",
        shortSpec: "Ultra-efficient, rebate-eligible",
        low: 2400,
        high: 4500,
        lifespanOrTimeline: "12–15 yrs",
        scopeNote: "Uses 60–70% less electricity than standard electric tanks; needs garage/basement air volume.",
        diyFriendly: false,
      },
      {
        id: "tankless-gas",
        label: "Tankless Gas (Condensing)",
        shortSpec: "Endless hot water, compact",
        low: 2800,
        high: 5800,
        lifespanOrTimeline: "18–20 yrs",
        scopeNote: "Wall-mounted on-demand hot water; often requires PVC venting and gas-line check.",
        diyFriendly: false,
      },
      {
        id: "tankless-electric",
        label: "Tankless Electric (Whole Home)",
        shortSpec: "Compact, high amp draw",
        low: 1800,
        high: 3800,
        lifespanOrTimeline: "15–20 yrs",
        scopeNote: "Best in warm southern states; often requires 200A panel with multiple 40A breakers.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "expansion-pan",
        label: "Thermal Expansion Tank & Drain Pan",
        description: "Code-required expansion tank, shutoff valve, and leak pan ($200–$450).",
        pricingType: "flat",
        low: 200,
        high: 450,
        defaultEnabled: true,
      },
      {
        id: "gas-vent-upgrade",
        label: "Gas Line / PVC Venting Conversion",
        description: "Upgraded 3/4-inch gas line or concentric PVC venting for tankless/power-vent ($450–$1,400).",
        pricingType: "flat",
        low: 450,
        high: 1400,
        defaultEnabled: false,
      },
      {
        id: "haul-permit",
        label: "Old Unit Haul-Away & Permit",
        description: "Drain/dispose of old tank plus local plumbing permit ($150–$450).",
        pricingType: "flat",
        low: 150,
        high: 450,
        defaultEnabled: true,
      },
    ],
    costFactors: [
      {
        title: "Same-Fuel Swap vs. Fuel/Type Conversion",
        detail: "Swapping a gas tank for a gas tank takes 3 hours; switching from a tank to tankless gas adds venting and gas-line sizing labor.",
      },
      {
        title: "Location & Code Upgrades",
        detail: "Units in finished attics or closets need drain pans, earthquake straps (West Coast), and proper combustion air.",
      },
      {
        title: "Utility & Efficiency Rebates",
        detail: "Heat pump hybrid water heaters frequently qualify for $500–$1,500+ in local electric utility rebates.",
      },
      {
        title: "Warranty Tier (6-Yr vs. 12-Yr)",
        detail: "Heavy-duty brass drain valves and dual anode rods add $200–$400 upfront but prevent premature tank leaks.",
      },
      {
        title: "Emergency Weekend Replacement",
        detail: "Replacing a leaking tank proactively during weekday hours avoids $300–$600 in emergency plumber surcharges.",
      },
    ],
    hiddenCosts: [
      "Upgrading electrical panel or running new 240V circuits for electric tankless ($800–$2,500).",
      "Installing a dedicated condensate drain line for condensing tankless or heat pump units.",
      "Pressure-reducing valve (PRV) replacement if home water pressure exceeds 80 PSI ($300–$550).",
      "Annual descaling flush kit for tankless units in hard-water areas.",
    ],
    workedExample: {
      title: "50-Gallon Gas Water Heater Swap in Columbus, Ohio",
      location: "Ohio (0.90x Lower-Cost Midwest Multiplier)",
      specs: "50-gal Natural Gas Tank · Expansion Tank + Pan · Haul-Away & Permit",
      lineItems: [
        { label: "50-Gallon Gas Tank Installed", range: "$1,400 – $2,800" },
        { label: "Thermal Expansion Tank & Pan", range: "$200 – $450" },
        { label: "Haul-Away, Permit & OH Multiplier (0.90×)", range: "$150 – $450 (−10%)" },
      ],
      totalRange: "$1,575 – $3,330",
      takeaway:
        "Most homeowners pay ~$1,900–$2,500 for a code-compliant 50-gallon gas tank swap completed in half a day.",
    },
    faqs: [
      {
        question: "How much does it cost to replace a 50-gallon water heater in 2027?",
        answer:
          "Installed 50-gallon water heaters typically cost $1,300–$2,400 for electric, $1,600–$3,000 for natural gas, and $2,600–$4,800 for heat pump hybrids before utility rebates.",
      },
      {
        question: "Is a tankless water heater worth the higher upfront cost?",
        answer:
          "Tankless gas units cost $1,500–$3,000 more upfront but last 18–20 years (nearly double a tank), save space, and deliver endless hot water.",
      },
      {
        question: "How long does a standard tank water heater last?",
        answer:
          "Most tank water heaters last 8 to 12 years. Flushing sediment annually and checking the anode rod around year 5 can extend lifespan.",
      },
      {
        question: "How long does water heater installation take?",
        answer:
          "A like-for-like tank replacement usually takes 2 to 4 hours; converting to a tankless system takes 6 to 8 hours.",
      },
      {
        question: "Why do plumbers add a thermal expansion tank?",
        answer:
          "Closed plumbing systems expand as water heats up; an expansion tank absorbs pressure spikes to protect pipes, valves, and your new tank warranty.",
      },
    ],
    relatedSlugs: [
      "hvac-replacement-cost-calculator",
      "bathroom-remodel-cost-calculator",
      "kitchen-remodel-cost-calculator",
      "basement-finishing-cost-calculator",
    ],
  },
];
