import { CalculatorConfig } from "@/types/calculator";

export const INTERIOR_CALCULATORS: CalculatorConfig[] = [
  {
    slug: "interior-painting-cost-calculator",
    title: "Interior House Painting Cost Calculator (2027 US Prices)",
    shortTitle: "Interior Painting",
    category: "Interior",
    metaDescription:
      "Calculate 2027 US interior house painting costs by floor area for walls only, walls + ceilings, or walls + trim + ceilings, plus DIY vs. Pro savings.",
    intro:
      "Estimate your 2027 US interior house painting cost by livable square footage, painting scope, and regional labor rates. Compare hiring professional painters against a DIY paint-and-supplies budget.",
    pricingMode: "per_unit",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Home Floor Area (Square Feet)",
    sizeHelperText:
      "Enter the livable floor area being painted (e.g., 2,000 sq ft whole home or 400 sq ft for a living/dining zone).",
    defaultSize: 2000,
    minSize: 200,
    maxSize: 5500,
    sizeStep: 100,
    sizePresets: [
      { label: "1,000 sq ft", value: 1000 },
      { label: "1,500 sq ft", value: 1500 },
      { label: "2,000 sq ft", value: 2000 },
      { label: "3,000 sq ft", value: 3000 },
    ],
    laborSharePct: 0.78,
    diyCostPct: 0.24,
    diyNote:
      "Labor makes up 70–85% of pro interior painting quotes. DIY painting a 2,000 sq ft home typically costs $1,200–$2,500 in premium paint, primer, rollers, and tape—saving 70%+ if you have 3–5 days.",
    typicalTimeline: "3–6 days",
    typicalTotalSummary: "$4,000 – $13,500 (2,000 sq ft)",
    avgUnitSummary: "$2.00 – $6.75 / floor sq ft",
    diySavingsSummary: "Save ~70–75% (Labor)",
    nationalAverageMidpoint: 8000,
    defaultMaterialId: "walls-ceilings",
    materials: [
      {
        id: "walls-only",
        label: "Walls Only (2 Coats)",
        shortSpec: "Standard color refresh",
        low: 2.0,
        high: 3.75,
        lifespanOrTimeline: "2–4 days",
        scopeNote: "2 coats of mid-to-premium acrylic latex on interior walls only.",
        diyFriendly: true,
      },
      {
        id: "walls-ceilings",
        label: "Walls + Ceilings",
        shortSpec: "Most popular whole-home",
        low: 3.0,
        high: 5.0,
        lifespanOrTimeline: "3–5 days",
        scopeNote: "Flat ceiling paint plus 2 coats on all walls; brightens entire rooms.",
        diyFriendly: true,
      },
      {
        id: "walls-trim-ceilings",
        label: "Walls + Trim + Ceilings",
        shortSpec: "Complete turnkey finish",
        low: 4.5,
        high: 6.75,
        lifespanOrTimeline: "4–7 days",
        scopeNote: "Includes baseboards, door frames, window trim, ceilings, and walls.",
        diyFriendly: true,
      },
    ],
    addons: [
      {
        id: "drywall-prep",
        label: "Drywall Patching & Skim Prep",
        description: "Repair nail pops, tape seams, cracks, and sand smooth ($0.35–$0.85/sq ft).",
        pricingType: "per_unit",
        low: 0.35,
        high: 0.85,
        defaultEnabled: true,
      },
      {
        id: "dark-to-light",
        label: "Heavy Primer / Dark-to-Light Color Change",
        description: "Dedicated stain-blocking primer coat to cover dark or bold colors ($0.40–$0.90/sq ft).",
        pricingType: "per_unit",
        low: 0.4,
        high: 0.9,
        defaultEnabled: false,
      },
      {
        id: "interior-doors",
        label: "Paint Interior Doors (8–12 Doors)",
        description: "Sand, prime, and spray/brush enamel on interior doors ($600–$1,400).",
        pricingType: "flat",
        low: 600,
        high: 1400,
        defaultEnabled: false,
      },
      {
        id: "accent-high-ceilings",
        label: "Two-Story Foyer / Vaulted Ceilings",
        description: "Extra scaffolding and cut-in labor for ceilings over 10 ft ($450–$1,200).",
        pricingType: "flat",
        low: 450,
        high: 1200,
        defaultEnabled: false,
      },
    ],
    costFactors: [
      {
        title: "Labor Dominates the Quote (70–85%)",
        detail: "Paint typically represents only 10–20% of the bill and supplies 5–10%. Prep work, masking, and crisp cut-ins drive most of the cost.",
      },
      {
        title: "Ceiling Height & Stairwells",
        detail: "10–18 ft vaulted ceilings and open two-story staircases require scaffolding and slow down rolling and cutting.",
      },
      {
        title: "Trim, Crown Molding & Doors",
        detail: "Detailed baseboards, wainscoting, and French doors require fine sanding and semi-gloss enamel brushwork.",
      },
      {
        title: "Wall Condition & Texture",
        detail: "Heavy orange-peel or knockdown textures absorb 20–30% more paint than smooth Level 4 drywall.",
      },
      {
        title: "Occupied vs. Empty Home",
        detail: "Empty homes before move-in cost 10–15% less because crews don't spend hours moving and plastic-wrapping furniture.",
      },
    ],
    hiddenCosts: [
      "Wallpaper stripping and adhesive removal before priming ($2–$5/sq ft of wall).",
      "Oil-based stain-blocking primer for smoke, water stains, or wood knots.",
      "Switching from oil-based trim paint to waterborne enamel (requires bonding primer).",
      "Multiple accent colors across rooms (adds wash-out and extra gallon waste).",
    ],
    workedExample: {
      title: "2,000 sq ft Home in Atlanta, GA — Walls + Ceilings",
      location: "Georgia (1.00x National Average)",
      specs: "2,000 sq ft floor area · Walls + Ceilings · Standard Drywall Prep",
      lineItems: [
        { label: "Walls + Ceilings Painting (2,000 sq ft × $3.00–$5.00)", range: "$6,000 – $10,000" },
        { label: "Drywall Patching & Prep (2,000 sq ft × $0.35–$0.85)", range: "$700 – $1,700" },
      ],
      totalRange: "$6,700 – $11,700",
      takeaway:
        "A pro crew typically charges ~$8,200–$9,500 for an empty 2,000 sq ft Atlanta home, while a DIY homeowner spends ~$1,500–$2,200 on premium paint and supplies.",
    },
    faqs: [
      {
        question: "How much does it cost to paint the inside of a 2,000 sq ft house in 2027?",
        answer:
          "Professionally painting a 2,000 sq ft US home costs $4,000–$7,500 for walls only, $6,000–$10,000 for walls and ceilings, and $9,000–$13,500 for walls, ceilings, and trim.",
      },
      {
        question: "How much does DIY interior painting cost for a 2,000 sq ft house?",
        answer:
          "Expect $1,200 to $2,500 for quality paint (Sherwin-Williams / Benjamin Moore), primer, rollers, drop cloths, and painter's tape.",
      },
      {
        question: "Is paint included in painter quotes?",
        answer:
          "Most licensed US painters include mid-to-upper-tier paint in their bid using contractor trade discounts, though ultra-premium low-VOC lines may add $20–$35/gallon.",
      },
      {
        question: "Should I paint before or after replacing flooring?",
        answer:
          "Always paint ceilings and walls before installing new carpet or hardwood so accidental drips never ruin new floors (just do a quick touch-up after baseboards go in).",
      },
      {
        question: "How long does it take pros to paint a whole house interior?",
        answer:
          "A 3-person crew typically finishes an empty 2,000 sq ft home in 3 to 5 days, or 5 to 7 days if trim, doors, and furniture masking are included.",
      },
    ],
    relatedSlugs: [
      "flooring-replacement-cost-calculator",
      "kitchen-remodel-cost-calculator",
      "bathroom-remodel-cost-calculator",
      "home-lighting-cost-calculator",
    ],
  },
  {
    slug: "kitchen-remodel-cost-calculator",
    title: "Kitchen Remodel Cost Calculator (2027 US Prices)",
    shortTitle: "Kitchen Remodel",
    category: "Interior",
    metaDescription:
      "Calculate 2027 US kitchen remodel costs across Refresh, Update, Renovation, and Full Remodel scopes with regional US labor multipliers.",
    intro:
      "Estimate your 2027 US kitchen project from a $1,500 weekend refresh to a full $75,000+ structural remodel. Adjust kitchen size, scope tier, regional labor rates, and appliance or cabinet upgrades.",
    pricingMode: "project_tier",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Kitchen Footprint (Square Feet)",
    sizeHelperText:
      "Baseline pricing reflects a standard 150–200 sq ft US kitchen; larger or smaller kitchens scale proportionally.",
    defaultSize: 175,
    minSize: 70,
    maxSize: 450,
    sizeStep: 15,
    sizePresets: [
      { label: "100 sq ft (Galley)", value: 100 },
      { label: "175 sq ft (Standard)", value: 175 },
      { label: "250 sq ft (Large)", value: 250 },
      { label: "350 sq ft (Chef's)", value: 350 },
    ],
    laborSharePct: 0.42,
    diyCostPct: 0.58,
    diyNote:
      "Cosmetic kitchen refreshes (painting cabinets, hardware, faucet) are great DIY projects saving 50%+. Full renovations involving gas, 240V electrical, quartz fabrication, and load-bearing walls require licensed pros.",
    typicalTimeline: "2 weeks – 4 months",
    typicalTotalSummary: "$15,000 – $60,000 (Renovation)",
    avgUnitSummary: "$125 – $350 / sq ft",
    diySavingsSummary: "Save ~35–50% (Cosmetic)",
    nationalAverageMidpoint: 35000,
    defaultMaterialId: "kitchen-renovation",
    materials: [
      {
        id: "kitchen-refresh",
        label: "Kitchen Refresh",
        shortSpec: "Paint, hardware, faucet",
        low: 500,
        high: 3500,
        lifespanOrTimeline: "1 weekend",
        scopeNote: "Wall paint, new cabinet pulls, updated faucet, and lighting swap.",
        diyFriendly: true,
      },
      {
        id: "kitchen-update",
        label: "Kitchen Update",
        shortSpec: "Appliances, lighting, backsplash",
        low: 5000,
        high: 25000,
        lifespanOrTimeline: "2–4 weeks",
        scopeNote: "Keep existing cabinet boxes; add new appliances, tile backsplash, and counters.",
        diyFriendly: true,
      },
      {
        id: "kitchen-renovation",
        label: "Kitchen Renovation (Same Layout)",
        shortSpec: "Cabinets, counters, floors",
        low: 15000,
        high: 60000,
        lifespanOrTimeline: "1–3 months",
        scopeNote: "New semi-custom cabinets, quartz countertops, flooring, sink, and appliances in same footprint.",
        diyFriendly: false,
      },
      {
        id: "kitchen-remodel",
        label: "Full Kitchen Remodel (Layout Change)",
        shortSpec: "Move walls, plumbing & rebuild",
        low: 40000,
        high: 150000,
        lifespanOrTimeline: "3–6 months",
        scopeNote: "Structural wall removal, relocated gas/plumbing, custom cabinetry, and island build.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "appliance-package",
        label: "Mid-Range Stainless Appliance Package",
        description: "Fridge, range, microwave/hood, and dishwasher ($3,500–$8,500).",
        pricingType: "flat",
        low: 3500,
        high: 8500,
        defaultEnabled: false,
      },
      {
        id: "island-addition",
        label: "Center Island with Seating & Outlets",
        description: "Custom island cabinetry, overhang quartz, and code-required power ($3,000–$7,500).",
        pricingType: "flat",
        low: 3000,
        high: 7500,
        defaultEnabled: false,
      },
      {
        id: "electrical-plumbing",
        label: "Electrical Panel & Plumbing Code Upgrades",
        description: "Dedicated GFCI/AFCI circuits, under-cabinet lighting, and valve updates ($1,500–$4,500).",
        pricingType: "flat",
        low: 1500,
        high: 4500,
        defaultEnabled: true,
      },
      {
        id: "permits-design",
        label: "Permits & Layout Plans",
        description: "Building, plumbing, and electrical permits (~1–3% of project, $500–$2,500).",
        pricingType: "flat",
        low: 500,
        high: 2500,
        defaultEnabled: true,
      },
    ],
    costFactors: [
      {
        title: "Cabinetry Tier (30–40% of Budget)",
        detail: "Stock cabinets cost $4,000–$9,000, semi-custom $10,000–$24,000, and inset custom cabinetry $25,000–$55,000+.",
      },
      {
        title: "Keeping vs. Moving Plumbing & Walls",
        detail: "Keeping the sink, range, and refrigerator in their current spots saves $8,000–$25,000 in plumbing, gas, and beam work.",
      },
      {
        title: "Countertop Material",
        detail: "Laminate runs $35–$65/sq ft installed, butcher block $55–$100, and quartz/granite $80–$160/sq ft.",
      },
      {
        title: "Electrical Code Updates",
        detail: "Modern NEC codes require dedicated 20-amp circuits for countertop appliances, dishwasher, disposal, and microwave.",
      },
      {
        title: "Contingency Buffer (15–20%)",
        detail: "Older kitchens frequently reveal hidden subfloor rot under dishwashers or outdated galvanized drain pipes.",
      },
    ],
    hiddenCosts: [
      "Structural steel or LVL header beam if removing a load-bearing wall ($3,500–$10,000).",
      "Subfloor leveling or water-damage repair under old sink/dishwasher ($600–$2,200).",
      "Venting a range hood through the roof or exterior wall ($500–$1,800).",
      "Dining out / temporary kitchenette costs during a 6–12 week renovation.",
    ],
    workedExample: {
      title: "175 sq ft Kitchen Renovation in Chicago Suburbs, IL",
      location: "Illinois (1.05x Multiplier)",
      specs: "175 sq ft · Same-Layout Renovation · Code Electrical/Plumbing + Permits",
      lineItems: [
        { label: "Kitchen Renovation Base (Cabinets, Quartz, Floors, Tile)", range: "$15,000 – $60,000" },
        { label: "Electrical & Plumbing Code Upgrades", range: "$1,500 – $4,500" },
        { label: "Permits & Illinois Multiplier (1.05×)", range: "$500 – $2,500 (+5%)" },
      ],
      totalRange: "$17,850 – $70,350",
      takeaway:
        "Most Chicago-area mid-range same-layout renovations land around $36,000–$45,000 with semi-custom cabinets and quartz countertops.",
    },
    faqs: [
      {
        question: "How much does an average US kitchen remodel cost in 2027?",
        answer:
          "A cosmetic update averages $12,000, a same-layout renovation averages $35,000 ($15K–$60K), and a full layout-change remodel averages $75,000 ($40K–$150K).",
      },
      {
        question: "What is the biggest expense in a kitchen remodel?",
        answer:
          "Cabinets and installation almost always take the largest slice—typically 30% to 40% of the total kitchen budget.",
      },
      {
        question: "How long will my kitchen be out of commission?",
        answer:
          "Expect 2–4 weeks for a surface update, 6–10 weeks for a same-layout renovation, and 3–6 months for a full structural remodel.",
      },
      {
        question: "Does a minor or major kitchen remodel have better ROI?",
        answer:
          "Minor-to-midrange kitchen updates consistently deliver higher resale ROI (often 75–90%) than ultra-luxury $100K+ gut remodels.",
      },
      {
        question: "How much contingency should I keep for a kitchen remodel?",
        answer:
          "Plan a 15% to 20% contingency buffer, especially in homes over 30 years old where plumbing and wiring upgrades are common.",
      },
    ],
    relatedSlugs: [
      "bathroom-remodel-cost-calculator",
      "flooring-replacement-cost-calculator",
      "interior-painting-cost-calculator",
      "home-lighting-cost-calculator",
    ],
  },
  {
    slug: "bathroom-remodel-cost-calculator",
    title: "Bathroom Remodel Cost Calculator (2027 US Prices)",
    shortTitle: "Bathroom Remodel",
    category: "Interior",
    metaDescription:
      "Calculate 2027 US bathroom remodel costs across Refresh, Update, Renovation, and Full Remodel tiers with regional labor multipliers.",
    intro:
      "Estimate your 2027 US bathroom remodel from a $1,000 weekend refresh to a $40,000+ primary bath layout rebuild. Compare scope tiers, tile/glass upgrades, and US regional multipliers.",
    pricingMode: "project_tier",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Bathroom Area (Square Feet)",
    sizeHelperText:
      "Baseline reflects a standard 45–60 sq ft full hall bath (5×9 ft); larger primary baths (100+ sq ft) scale up proportionally.",
    defaultSize: 60,
    minSize: 25,
    maxSize: 200,
    sizeStep: 5,
    sizePresets: [
      { label: "35 sq ft (Half Bath)", value: 35 },
      { label: "60 sq ft (Full Hall)", value: 60 },
      { label: "100 sq ft (Primary)", value: 100 },
      { label: "140 sq ft (Luxury Suite)", value: 140 },
    ],
    laborSharePct: 0.5,
    diyCostPct: 0.45,
    diyNote:
      "Painting, vanity swaps, mirrors, and faucets are very DIY-friendly. Waterproof shower pans (Schluter/Kerdi), plumbing rough-ins, and large-format tile are best left to licensed pros.",
    typicalTimeline: "2–6 weeks",
    typicalTotalSummary: "$8,000 – $35,000 (Renovation)",
    avgUnitSummary: "$150 – $400 / sq ft",
    diySavingsSummary: "Save ~40–50% (Cosmetic)",
    nationalAverageMidpoint: 18000,
    defaultMaterialId: "bath-renovation",
    materials: [
      {
        id: "bath-refresh",
        label: "Bathroom Refresh",
        shortSpec: "Paint, fixtures, hardware",
        low: 300,
        high: 2500,
        lifespanOrTimeline: "1 weekend",
        scopeNote: "Fresh moisture-resistant paint, new showerhead, faucet, and towel bars.",
        diyFriendly: true,
      },
      {
        id: "bath-update",
        label: "Bathroom Update",
        shortSpec: "Vanity, toilet, mirror, lighting",
        low: 2500,
        high: 12000,
        lifespanOrTimeline: "1–2 weeks",
        scopeNote: "Keep existing tub/shower; replace vanity, toilet, flooring, and lighting.",
        diyFriendly: true,
      },
      {
        id: "bath-renovation",
        label: "Bathroom Renovation (Same Layout)",
        shortSpec: "Full wet-area redo, same plumbing",
        low: 8000,
        high: 35000,
        lifespanOrTimeline: "2–6 weeks",
        scopeNote: "New tiled shower or tub, waterproof membrane, tile floor, vanity, and fixtures.",
        diyFriendly: false,
      },
      {
        id: "bath-remodel",
        label: "Full Bathroom Remodel (Layout Change)",
        shortSpec: "Move drains, walls & structural",
        low: 20000,
        high: 75000,
        lifespanOrTimeline: "2–4 months",
        scopeNote: "Expand footprint, relocate toilet/shower drains, double vanity, freestanding tub.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "frameless-glass",
        label: "Custom Frameless Glass Shower Door",
        description: "Heavy 3/8-inch tempered glass enclosure installed ($1,200–$2,800).",
        pricingType: "flat",
        low: 1200,
        high: 2800,
        defaultEnabled: false,
      },
      {
        id: "heated-floor",
        label: "Electric Radiant Heated Tile Floor",
        description: "Under-tile heating mat with programmable thermostat ($800–$2,000).",
        pricingType: "flat",
        low: 800,
        high: 2000,
        defaultEnabled: false,
      },
      {
        id: "exhaust-fan",
        label: "Quiet Humidity-Sensing Exhaust Fan",
        description: "Vent moisture outside through roof or soffit ($350–$900).",
        pricingType: "flat",
        low: 350,
        high: 900,
        defaultEnabled: true,
      },
      {
        id: "permits",
        label: "Plumbing & Building Permits",
        description: "Municipal wet-area and electrical inspection permits ($250–$900).",
        pricingType: "flat",
        low: 250,
        high: 900,
        defaultEnabled: true,
      },
    ],
    costFactors: [
      {
        title: "Wet Area: Acrylic Insert vs. Custom Tile",
        detail: "Prefab acrylic tub/shower surrounds save $2,500–$5,000 compared to custom waterproofed porcelain or marble tile showers.",
      },
      {
        title: "Moving Plumbing Drains",
        detail: "Relocating a toilet stack or shower drain through joists or a concrete slab adds $2,500–$7,000 quickly.",
      },
      {
        title: "Waterproofing & Mold Remediation",
        detail: "Hidden moisture behind old shower tile often requires subfloor replacement and modern waterproof membranes.",
      },
      {
        title: "Vanity & Countertop Tier",
        detail: "Big-box pre-assembled vanities start at $500–$1,200, while custom double vanities with quartz tops run $3,000–$7,500.",
      },
      {
        title: "Tight Space Labor Efficiency",
        detail: "Bathrooms pack plumber, electrician, tile setter, and glass installer into a small room, keeping labor near 50% of cost.",
      },
    ],
    hiddenCosts: [
      "Rotted subfloor around the toilet flange or tub drain ($500–$1,800).",
      "Upgrading galvanized supply lines or cast-iron drains uncovered during demo ($1,000–$3,500).",
      "GFCI electrical circuit upgrades and recessed shower-rated lighting.",
      "Custom glass wait time (2–3 weeks after tile is finished).",
    ],
    workedExample: {
      title: "60 sq ft Full Hall Bath Renovation in Raleigh, NC",
      location: "North Carolina (1.00x National Average)",
      specs: "60 sq ft · Same-Layout Full Renovation · Exhaust Fan + Permits",
      lineItems: [
        { label: "Full Same-Layout Bathroom Renovation", range: "$8,000 – $35,000" },
        { label: "Quiet Exhaust Fan Upgrade", range: "$350 – $900" },
        { label: "Plumbing & Electrical Permits", range: "$250 – $900" },
      ],
      totalRange: "$8,600 – $36,800",
      takeaway:
        "Most US homeowners spend ~$16,000–$21,000 for a crisp, tiled same-layout hall bathroom renovation with new vanity, toilet, and fixtures.",
    },
    faqs: [
      {
        question: "How much does a standard bathroom renovation cost in 2027?",
        answer:
          "A cosmetic refresh averages $1,000, an update averages $6,000, a full same-layout renovation averages $18,000 ($8K–$35K), and a layout-change remodel averages $40,000.",
      },
      {
        question: "Is it cheaper to keep the tub or convert to a walk-in shower?",
        answer:
          "Keeping a standard alcove tub is usually slightly cheaper; a custom tiled walk-in shower with frameless glass typically adds $2,000–$5,000.",
      },
      {
        question: "How long does a bathroom remodel take?",
        answer:
          "A cosmetic update takes 1–2 weeks, a full same-layout tile renovation takes 3–5 weeks, and a structural primary bath remodel takes 2–4 months.",
      },
      {
        question: "What adds the most value in a bathroom remodel?",
        answer:
          "Clean porcelain tile, a double-sink quartz vanity (in primary baths), bright layered lighting, and frameless glass deliver the strongest buyer appeal.",
      },
      {
        question: "Do I need a permit to remodel a bathroom?",
        answer:
          "Purely cosmetic swaps (paint, faucet, mirror) usually don't require a permit, but changing shower valves, wiring, exhaust vents, or layout does.",
      },
    ],
    relatedSlugs: [
      "kitchen-remodel-cost-calculator",
      "flooring-replacement-cost-calculator",
      "water-heater-replacement-cost-calculator",
      "interior-painting-cost-calculator",
    ],
  },
  {
    slug: "flooring-replacement-cost-calculator",
    title: "Flooring Replacement Cost Calculator (2027 US Prices)",
    shortTitle: "Flooring Replacement",
    category: "Interior",
    metaDescription:
      "Calculate 2027 US flooring replacement costs per sq ft for LVP vinyl plank, laminate, carpet, engineered hardwood, solid hardwood, and porcelain tile.",
    intro:
      "Estimate your 2027 US flooring replacement cost by square footage, flooring type, old floor removal, and subfloor prep. Compare LVP, laminate, carpet, hardwood, and tile with regional labor multipliers.",
    pricingMode: "per_unit",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Floor Area to Replace (Square Feet)",
    sizeHelperText: "Enter net area being replaced (tip: contractors order 10% extra material for cuts and waste).",
    defaultSize: 1200,
    minSize: 150,
    maxSize: 4500,
    sizeStep: 50,
    sizePresets: [
      { label: "500 sq ft (1–2 rooms)", value: 500 },
      { label: "1,000 sq ft", value: 1000 },
      { label: "1,200 sq ft (Main level)", value: 1200 },
      { label: "2,000 sq ft (Whole home)", value: 2000 },
    ],
    laborSharePct: 0.45,
    diyCostPct: 0.55,
    diyNote:
      "Click-lock LVP and laminate are very DIY-friendly and save ~40–45% on labor. Nail-down solid hardwood, sanding/finishing, and large-format porcelain tile are best done by specialists.",
    typicalTimeline: "1–2 weeks",
    typicalTotalSummary: "$3,000 – $25,000",
    avgUnitSummary: "$5 – $14 / sq ft",
    diySavingsSummary: "Save ~40–45% (LVP/Laminate)",
    nationalAverageMidpoint: 10000,
    defaultMaterialId: "lvp-vinyl",
    materials: [
      {
        id: "carpet",
        label: "Plush / Berber Carpet + Pad",
        shortSpec: "Warm, budget bedroom choice",
        low: 3.5,
        high: 7.5,
        lifespanOrTimeline: "8–12 yrs",
        scopeNote: "Soft and quiet underfoot; includes 8-lb moisture-barrier pad.",
        diyFriendly: false,
      },
      {
        id: "laminate",
        label: "Water-Resistant Laminate",
        shortSpec: "Scratch-resistant wood look",
        low: 4.5,
        high: 8.5,
        lifespanOrTimeline: "15–20 yrs",
        scopeNote: "Tough wear layer for pets; avoid standing water in full baths.",
        diyFriendly: true,
      },
      {
        id: "lvp-vinyl",
        label: "Luxury Vinyl Plank (LVP)",
        shortSpec: "100% waterproof, top US pick",
        low: 5.0,
        high: 10.5,
        lifespanOrTimeline: "15–25 yrs",
        scopeNote: "Waterproof SPC/WPC core; ideal for kitchens, pets, and basements.",
        diyFriendly: true,
      },
      {
        id: "engineered-hardwood",
        label: "Engineered Hardwood",
        shortSpec: "Real wood veneer, stable",
        low: 8.0,
        high: 15.0,
        lifespanOrTimeline: "25–40 yrs",
        scopeNote: "Real oak/maple top layer that handles humidity swings better than solid wood.",
        diyFriendly: true,
      },
      {
        id: "solid-hardwood",
        label: "Solid Hardwood (Oak / Maple)",
        shortSpec: "Refinishable heirloom wood",
        low: 10.0,
        high: 19.0,
        lifespanOrTimeline: "50–100 yrs",
        scopeNote: "Can be sanded and refinished multiple times; highest resale prestige.",
        diyFriendly: false,
      },
      {
        id: "porcelain-tile",
        label: "Porcelain / Ceramic Tile",
        shortSpec: "Waterproof, heavy-duty",
        low: 10.0,
        high: 20.0,
        lifespanOrTimeline: "40–60 yrs",
        scopeNote: "Ideal for baths, mudrooms, and warm climates; includes mortar & grout.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "old-floor-removal",
        label: "Old Flooring Tear-Out & Disposal",
        description: "Remove carpet, pad, old wood, or glued tile ($1.00–$3.50/sq ft).",
        pricingType: "per_unit",
        low: 1.0,
        high: 3.5,
        defaultEnabled: true,
      },
      {
        id: "subfloor-leveling",
        label: "Subfloor Leveling & Squeak Repair",
        description: "Self-leveling compound or plywood patching for flat install ($1.00–$2.50/sq ft).",
        pricingType: "per_unit",
        low: 1.0,
        high: 2.5,
        defaultEnabled: false,
      },
      {
        id: "baseboards-trim",
        label: "New Quarter-Round / Shoe Molding",
        description: "Remove and reinstall or replace perimeter shoe molding ($350–$950).",
        pricingType: "flat",
        low: 350,
        high: 950,
        defaultEnabled: true,
      },
      {
        id: "stairs-refinish",
        label: "Matching Stair Treads (1 Flight)",
        description: "Install matching stair nosing and treads on 12–14 steps ($1,200–$2,800).",
        pricingType: "flat",
        low: 1200,
        high: 2800,
        defaultEnabled: false,
      },
    ],
    costFactors: [
      {
        title: "Subfloor Flatness",
        detail: "Click-lock LVP and large-format tile require subfloors flat within 3/16 inch over 10 feet—uneven slabs need self-leveling compound.",
      },
      {
        title: "Old Floor Type Being Removed",
        detail: "Pulling up carpet costs ~$1/sq ft, while chipping up thinset ceramic tile can run $3.50–$5.50/sq ft.",
      },
      {
        title: "Material Waste Factor (10–15%)",
        detail: "Diagonal layouts, closets, and angled hallways require ordering 10–15% extra planks or tiles.",
      },
      {
        title: "Stairs & Transitions",
        detail: "Stair treads, flush nosings, and metal/wood doorway transitions add skilled carpentry hours.",
      },
      {
        title: "Furniture Moving & Appliances",
        detail: "Clearing rooms yourself before installers arrive saves $200–$600 in moving charges.",
      },
    ],
    hiddenCosts: [
      "Pulling and resetting toilets and vanities in bathrooms ($150–$300 each).",
      "Undercutting door jambs and trimming interior doors to clear thicker wood or tile.",
      "Moisture vapor barrier over concrete slabs ($0.35–$0.75/sq ft).",
      "Acclimation time (wood/laminate should sit inside your home 48–72 hours before installation).",
    ],
    workedExample: {
      title: "1,200 sq ft Luxury Vinyl Plank (LVP) in Phoenix, Arizona",
      location: "Arizona (1.00x National Average)",
      specs: "1,200 sq ft · Waterproof LVP · Old Floor Removal + Shoe Molding",
      lineItems: [
        { label: "LVP Material & Installation (1,200 sq ft × $5.00–$10.50)", range: "$6,000 – $12,600" },
        { label: "Old Floor Removal (1,200 sq ft × $1.00–$3.50)", range: "$1,200 – $4,200" },
        { label: "Quarter-Round / Shoe Molding", range: "$350 – $950" },
      ],
      totalRange: "$7,550 – $17,750",
      takeaway:
        "Most US homeowners pay ~$9,500–$11,500 for 1,200 sq ft of mid-to-upper-tier 20-mil LVP installed cleanly in 2–4 days.",
    },
    faqs: [
      {
        question: "How much does whole-home flooring replacement cost in 2027?",
        answer:
          "Whole-home flooring replacement in 2027 typically ranges from $3,000 to $25,000 (averaging ~$10,000) depending on total square footage and whether you choose carpet, LVP, or solid hardwood.",
      },
      {
        question: "What wear layer should I look for in LVP flooring?",
        answer:
          "For busy US households with kids or dogs, choose at least a 12-mil wear layer (20-mil is ideal) and a rigid SPC core at least 5mm–6.5mm thick.",
      },
      {
        question: "Can LVP be installed over existing tile?",
        answer:
          "Yes, if the tile is firmly bonded and grout lines are skim-coated flat, though removing old flooring avoids height issues at exterior doors and dishwashers.",
      },
      {
        question: "Which flooring has the highest resale ROI?",
        answer:
          "Solid or engineered white oak hardwood offers the highest resale appeal in living areas, while waterproof LVP is the top value performer for mid-range homes and basements.",
      },
      {
        question: "How long does flooring installation take?",
        answer:
          "Most 1,000–1,500 sq ft LVP, laminate, or carpet projects finish in 2 to 4 days; site-finished hardwood or tile takes 5 to 10 days.",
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
    slug: "basement-finishing-cost-calculator",
    title: "Basement Finishing Cost Calculator (2027 US Prices)",
    shortTitle: "Basement Finishing",
    category: "Interior",
    metaDescription:
      "Calculate 2027 US basement finishing costs by square footage, finish level, bathroom addition, egress window, and regional labor rates.",
    intro:
      "Calculate your 2027 US basement finishing budget by square footage, finish quality, and popular add-ons like a full bathroom, egress window, or wet bar. Includes US regional cost multipliers.",
    pricingMode: "per_unit",
    unitLabel: "sq ft",
    unitSingular: "sq ft",
    sizeInputLabel: "Basement Area to Finish (Square Feet)",
    sizeHelperText: "Most US basement finishing projects cover 700 to 1,200 sq ft of usable living space.",
    defaultSize: 1000,
    minSize: 300,
    maxSize: 2500,
    sizeStep: 50,
    sizePresets: [
      { label: "600 sq ft", value: 600 },
      { label: "1,000 sq ft", value: 1000 },
      { label: "1,400 sq ft", value: 1400 },
      { label: "1,800 sq ft", value: 1800 },
    ],
    laborSharePct: 0.55,
    diyCostPct: 0.45,
    diyNote:
      "Framing, insulating, painting, and LVP flooring can be DIY-managed to save 35–45%, while electrical rough-in, HVAC duct extensions, plumbing, and egress concrete cutting should be licensed trades.",
    typicalTimeline: "1–3 months",
    typicalTotalSummary: "$15,000 – $65,000 (1,000 sq ft)",
    avgUnitSummary: "$25 – $65 / sq ft",
    diySavingsSummary: "Save ~35–45% (Partial DIY)",
    nationalAverageMidpoint: 35000,
    defaultMaterialId: "standard-living",
    materials: [
      {
        id: "basic-rec",
        label: "Basic Open Rec Room",
        shortSpec: "Framing, drywall, LVP/carpet, lights",
        low: 18,
        high: 32,
        lifespanOrTimeline: "4–6 weeks",
        scopeNote: "Open playroom or media space with painted or drop ceiling and basic outlets.",
        diyFriendly: true,
      },
      {
        id: "standard-living",
        label: "Standard Living + Office / Bedroom",
        shortSpec: "Partition walls, drywall ceiling, trim",
        low: 28,
        high: 48,
        lifespanOrTimeline: "6–10 weeks",
        scopeNote: "Finished drywall ceilings, recessed LEDs, insulated walls, and partitioned rooms.",
        diyFriendly: false,
      },
      {
        id: "mid-with-bath",
        label: "Mid-Range Living + Full Bath",
        shortSpec: "Complete guest suite & bath",
        low: 40,
        high: 68,
        lifespanOrTimeline: "8–12 weeks",
        scopeNote: "Includes upgraded finishes, tiled bathroom, soundproofing, and solid-core doors.",
        diyFriendly: false,
      },
      {
        id: "luxury-suite",
        label: "Luxury Suite / In-Law Apartment",
        shortSpec: "Wet bar/kitchenette, custom built-ins",
        low: 60,
        high: 95,
        lifespanOrTimeline: "3–4 months",
        scopeNote: "Custom millwork, stone bar, full bath, dedicated mini-split/HVAC zone, and egress.",
        diyFriendly: false,
      },
    ],
    addons: [
      {
        id: "egress-window",
        label: "Code-Compliant Egress Window & Well",
        description: "Concrete foundation cut, window, and ladder well required for legal bedrooms ($3,000–$6,500).",
        pricingType: "flat",
        low: 3000,
        high: 6500,
        defaultEnabled: true,
      },
      {
        id: "waterproofing",
        label: "Interior French Drain / Sump Backup",
        description: "Moisture mitigation before framing over concrete walls ($2,500–$6,000).",
        pricingType: "flat",
        low: 2500,
        high: 6000,
        defaultEnabled: false,
      },
      {
        id: "wet-bar",
        label: "Wet Bar / Beverage Station",
        description: "Base cabinets, quartz counter, bar sink, and beverage fridge rough-in ($4,000–$9,500).",
        pricingType: "flat",
        low: 4000,
        high: 9500,
        defaultEnabled: false,
      },
      {
        id: "permits",
        label: "Building, Electrical & Plumbing Permits",
        description: "Full municipal plan review and rough/final inspections ($500–$2,000).",
        pricingType: "flat",
        low: 500,
        high: 2000,
        defaultEnabled: true,
      },
    ],
    costFactors: [
      {
        title: "Moisture & Waterproofing First",
        detail: "Never frame over damp foundation walls. Fixing grading, dehumidification, or sump drains first protects your entire investment.",
      },
      {
        title: "Plumbing Rough-Ins vs. Slab Sawing",
        detail: "If your builder pre-plumbed basement drain stubs, adding a bathroom saves $2,500–$5,000 compared to jackhammering the concrete slab.",
      },
      {
        title: "Egress Windows for Legal Bedrooms",
        detail: "US residential building codes require an egress window or walkout door in every legal basement bedroom.",
      },
      {
        title: "Ceiling Choice & Duct Soffits",
        detail: "Painted exposed rafters save $3–$5/sq ft, drop tiles keep pipes accessible, and drywalled soffits look cleanest.",
      },
      {
        title: "HVAC Extension & Insulation",
        detail: "Rigid foam board against foundation walls plus supply/return ductwork keeps the basement comfortable year-round.",
      },
    ],
    hiddenCosts: [
      "Radon mitigation system if basement levels test above 4.0 pCi/L ($1,000–$1,800).",
      "Upgrading an undersized electrical panel to handle new basement circuits ($1,500–$3,500).",
      "Relocating low-hanging plumbing pipes or main HVAC trunks for head clearance.",
      "Sound-attenuation batts (Rockwool) in floor joists between main level and basement ($1.50–$2.50/sq ft).",
    ],
    workedExample: {
      title: "1,000 sq ft Basement Finishing in Indianapolis, Indiana",
      location: "Indiana (0.90x Lower-Cost Midwest Multiplier)",
      specs: "1,000 sq ft · Standard Living + Bedroom · Egress Window + Permits",
      lineItems: [
        { label: "Standard Basement Finish (1,000 sq ft × $28–$48)", range: "$28,000 – $48,000" },
        { label: "Egress Window & Well Cut-In", range: "$3,000 – $6,500" },
        { label: "Permits & Indiana Multiplier (0.90×)", range: "$500 – $2,000 (−10%)" },
      ],
      totalRange: "$28,350 – $50,850",
      takeaway:
        "A permitted 1,000 sq ft Midwest basement with a legal egress bedroom typically lands around $35,000–$42,000 and adds roughly 70–75% of its cost to resale value.",
    },
    faqs: [
      {
        question: "How much does it cost to finish a 1,000 sq ft basement in 2027?",
        answer:
          "In 2027, finishing a 1,000 sq ft US basement ranges from $15,000 to $65,000, averaging around $35,000 when including a bathroom or egress window.",
      },
      {
        question: "What is the best flooring for a finished basement?",
        answer:
          "Waterproof Luxury Vinyl Plank (LVP) or porcelain tile over a concrete slab are the safest choices; avoid solid hardwood below grade.",
      },
      {
        question: "Do I need a permit to finish my basement?",
        answer:
          "Yes—permits ensure fireblocking, egress safety, and electrical compliance, and let appraisers count the finished square footage when you sell.",
      },
      {
        question: "How long does basement finishing take?",
        answer:
          "Most 800–1,200 sq ft basement builds take 6 to 12 weeks from framing to final inspection.",
      },
      {
        question: "What ceiling height is required for a finished basement?",
        answer:
          "Most US codes (IRC) require at least 7 feet of clear ceiling height in habitable rooms, with beams and ducts allowed down to 6 feet 4 inches.",
      },
    ],
    relatedSlugs: [
      "flooring-replacement-cost-calculator",
      "bathroom-remodel-cost-calculator",
      "home-lighting-cost-calculator",
      "hvac-replacement-cost-calculator",
    ],
  },
];
