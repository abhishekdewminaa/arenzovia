export interface StateLocalGuide {
  slug: string;
  headline: string;
  weatherAndCode: string;
  permitAndLicensing: string;
  popularMaterials: string;
  seasonalTiming: string;
  majorMetros: Array<{
    metro: string;
    costNote: string;
  }>;
  localTips: string[];
  stateFaqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const STATE_LOCAL_GUIDES: Record<string, StateLocalGuide> = {
  california: {
    slug: "california",
    headline: "California Local Building Codes, Title 24 & Contractor Rules",
    weatherAndCode:
      "California projects must comply with Title 24 energy efficiency standards, cool-roof reflectance rules in many climate zones, and strict seismic strapping for structural and mechanical work. Coastal homes face salt-air corrosion, while inland valleys and foothills require wildfire-resistant (Class A) exterior assemblies and defensible-space clearances.",
    permitAndLicensing:
      "Any home improvement project over $500 in combined labor and materials requires a state-licensed contractor verified through the Contractors State License Board (CSLB). Municipal permit fees in Los Angeles, San Francisco, and San Diego are among the highest in the US ($300 to $1,200+ for standard trades, and more for structural remodels).",
    popularMaterials:
      "Homeowners favor cool-rated architectural shingles, clay or concrete tile, standing seam metal in wildfire zones, stucco or fiber cement siding, and high-efficiency heat pump HVAC and water heaters supported by state electrification incentives.",
    seasonalTiming:
      "Dry summers make May through October the busiest window for roofing, painting, and exterior work, which pushes bids higher. Booking interior remodels or HVAC changeouts in late fall or winter often yields faster scheduling and better contractor availability.",
    majorMetros: [
      { metro: "San Francisco Bay Area", costNote: "Highest labor rates statewide (1.30x–1.40x) and multi-week permit review queues." },
      { metro: "Los Angeles & Orange County", costNote: "Strong competition among trades, but strict LADBS inspections and tight urban staging add 10%–15%." },
      { metro: "San Diego", costNote: "Coastal corrosion specs and Title 24 cool-roof rules are standard across most neighborhoods." },
      { metro: "Sacramento & Central Valley", costNote: "10%–15% lower labor than coastal metros, with heavy summer demand for high-SEER2 cooling." },
    ],
    localTips: [
      "Verify every contractor's active license and workers' compensation policy on cslb.ca.gov before paying any deposit.",
      "California law caps home improvement down payments at 10% of the contract price or $1,000, whichever is less.",
      "Ask if your city requires a Title 24 CF1R/HERS energy verification test for HVAC, windows, or roofing replacements.",
      "For homes in High Fire Hazard Severity Zones, confirm Class A fire ratings on roofing, vents, and siding before ordering materials.",
    ],
    stateFaqs: [
      {
        question: "Do I need a CSLB-licensed contractor for home repairs in California?",
        answer:
          "Yes. California requires a valid Contractors State License Board (CSLB) license for any project totaling $500 or more in combined labor and materials. You can verify license status and bond coverage free online before signing.",
      },
      {
        question: "How much deposit can a California contractor legally ask for?",
        answer:
          "Under California Business & Professions Code, a contractor cannot collect a down payment larger than 10% of the total contract price or $1,000, whichever is less, with progress payments tied to completed milestones.",
      },
      {
        question: "Why are home remodeling costs 25% to 35% higher in California?",
        answer:
          "Higher prevailing wages, workers' compensation insurance, Title 24 energy compliance, seismic hardware, and municipal permit fees combine to push California installed bids roughly 1.30x above the US baseline.",
      },
    ],
  },
  texas: {
    slug: "texas",
    headline: "Texas Hail Zones, Windstorm Rules & Local Permit Guide",
    weatherAndCode:
      "North and Central Texas sit in one of the most active hail corridors in the US, making Class 4 impact-resistant roofing and durable exterior siding a top priority. Along the Gulf Coast (14 coastal counties), exterior replacements must meet Texas Department of Insurance (TDI) Windstorm WPI-8 certification standards.",
    permitAndLicensing:
      "Texas does not issue a statewide general contractor or roofing license, so homeowner vetting is critical. Electrical, plumbing, and HVAC trades are licensed statewide through the Texas Department of Licensing and Regulation (TDLR) and TSBPE. Most major cities require permits ($100 to $450) for roofing, HVAC, fences, and remodels.",
    popularMaterials:
      "Class 4 impact-resistant architectural shingles, radiant-barrier roof decking, cedar privacy fences with steel posts (to prevent clay-soil leaning), high-SEER2 heat pumps/AC systems, and brick or fiber cement siding dominate Texas homes.",
    seasonalTiming:
      "Spring hailstorms trigger sudden demand spikes for roofers and exterior crews across Dallas-Fort Worth, Austin, and San Antonio. Scheduling non-emergency replacements in late fall or winter avoids storm-chaser markups and long lead times.",
    majorMetros: [
      { metro: "Dallas-Fort Worth", costNote: "Competitive labor pool (0.98x–1.02x), but spring hailstorms regularly cause temporary material and crew shortages." },
      { metro: "Austin", costNote: "Fast-growing metro with slightly higher labor rates and strict municipal tree/impervious-cover permit rules." },
      { metro: "Houston", costNote: "High humidity and Gulf windstorm codes drive moisture-resistant materials and dehumidifying HVAC sizing." },
      { metro: "San Antonio", costNote: "Generally 5%–10% below Austin pricing; expansive clay soil makes deep fence and deck footings essential." },
    ],
    localTips: [
      "Because Texas has no state roofing or general contractor license, verify local city registration, general liability insurance, and a physical local address.",
      "Ask your insurer about premium discounts for Class 4 impact-resistant shingles—savings often repay the upgrade within 3 to 5 years.",
      "In coastal counties, confirm your contractor files for a TDI WPI-8 Windstorm Certificate before final payment.",
      "Always verify TDLR license numbers for HVAC and electrical work and TSBPE licenses for plumbing and water heaters.",
    ],
    stateFaqs: [
      {
        question: "Are roofing contractors licensed by the state of Texas?",
        answer:
          "No. Texas does not require a state license for roofers or general remodelers, though HVAC, electrical, and plumbing trades are strictly state-licensed. Always check general liability insurance, local references, and municipal registration.",
      },
      {
        question: "Do I need a permit for a roof or fence replacement in Texas?",
        answer:
          "Most major Texas cities—including Dallas, Houston, Austin, and San Antonio—require permits for full roof replacements, HVAC swaps, and new fences, typically costing $100 to $450 depending on project value.",
      },
      {
        question: "What is a TDI WPI-8 certificate in coastal Texas?",
        answer:
          "Homes in Texas's 14 Gulf Coast counties require a Texas Department of Insurance WPI-8 inspection certificate on new roofs, windows, and siding to maintain eligibility for Texas Windstorm Insurance Association (TWIA) coverage.",
      },
    ],
  },
  florida: {
    slug: "florida",
    headline: "Florida Building Code, Hurricane Standards & DBPR Licensing",
    weatherAndCode:
      "Florida enforces some of the strictest wind-uplift and hurricane-resistance standards in the country under the Florida Building Code (FBC). Miami-Dade and Broward counties fall inside the High-Velocity Hurricane Zone (HVHZ), requiring Miami-Dade Notice of Acceptance (NOA) rated roofing, impact windows, and reinforced fasteners.",
    permitAndLicensing:
      "Roofing, HVAC, plumbing, electrical, and general contractors must hold an active license through the Florida Department of Business and Professional Regulation (DBPR) or a registered county competency board. Permits ($150 to $650+) are strictly enforced and require documented in-progress inspections.",
    popularMaterials:
      "Concrete and clay barrel tile, standing seam aluminum or Galvalume metal, peel-and-stick secondary water barriers, impact-rated low-E windows, vinyl privacy fencing, and variable-speed heat pumps built for heavy latent humidity removal.",
    seasonalTiming:
      "Hurricane season (June through November) brings afternoon thunderstorms and post-storm contractor backlogs. Dry-season months (December through April) offer the most predictable exterior schedules and fewest weather delays.",
    majorMetros: [
      { metro: "Miami-Dade & Fort Lauderdale", costNote: "HVHZ product approvals and coastal labor push costs 15%–25% above the Florida statewide average." },
      { metro: "Tampa Bay", costNote: "Balanced statewide baseline (~0.95x) with strong competition for roofing, stucco, and HVAC replacements." },
      { metro: "Orlando", costNote: "Competitive central Florida labor pool; HOA architectural review is common across suburban communities." },
      { metro: "Jacksonville", costNote: "Slightly lower labor rates than South Florida, with coastal salt-air corrosion specs near the beaches." },
    ],
    localTips: [
      "Verify every contractor's DBPR license at myfloridalicense.com and confirm they pull the permit in their own name (never as an owner-builder).",
      "Request a Wind Mitigation Inspection (Form OIR-B1-1802) after a roof or impact-window upgrade to unlock major Florida homeowners insurance discounts.",
      "Ensure your roofer installs a self-adhering secondary water barrier (peel-and-stick underlayment) to meet current FBC standards.",
      "Check HOA architectural guidelines before ordering exterior paint colors, fence styles, or roof tile profiles.",
    ],
    stateFaqs: [
      {
        question: "How does a Wind Mitigation Inspection save money in Florida?",
        answer:
          "After installing a new FBC-compliant roof with secondary water barrier and upgraded nail patterns—or impact windows—a licensed inspector can complete Form OIR-B1-1802, often reducing Florida windstorm insurance premiums by hundreds to thousands per year.",
      },
      {
        question: "Are Miami-Dade and Broward County project costs higher than the rest of Florida?",
        answer:
          "Yes. Because Miami-Dade and Broward lie in the High-Velocity Hurricane Zone (HVHZ), materials must carry Miami-Dade NOA approvals and pass extra nailing and dry-in inspections, adding 15% to 25% over central and north Florida.",
      },
      {
        question: "Can I hire an unlicensed handyman for roofing or HVAC in Florida?",
        answer:
          "No. Florida law requires DBPR-licensed contractors for roofing, HVAC, electrical, plumbing, and structural remodeling, and unlicensed work can void homeowners insurance coverage and fail permit closeout.",
      },
    ],
  },
  "new-york": {
    slug: "new-york",
    headline: "New York City vs. Upstate Costs, Snow Loads & Permit Rules",
    weatherAndCode:
      "New York spans two distinct building environments: dense urban housing in New York City and Long Island, and heavy lake-effect snow zones across Upstate New York. Cold-climate ice-and-water shield underlayment, deep 42–48 inch frost-line footings, and high-efficiency heating systems are standard requirements.",
    permitAndLicensing:
      "Contractor licensing is handled at the city and county level (such as NYC DCWP Home Improvement Contractor licenses, Nassau/Suffolk County, and Westchester). NYC Department of Buildings (DOB) filings and co-op/condo board alteration agreements add both time and cost compared to Upstate municipalities.",
    popularMaterials:
      "Architectural asphalt shingles with full ice-dam membranes, slate and standing seam metal on historic homes, cold-climate ducted or ductless heat pumps (eligible for NYSERDA rebates), fiber cement or insulated vinyl siding, and quartz/semi-custom cabinetry.",
    seasonalTiming:
      "Exterior work slows sharply from December through March due to freezing temperatures and snow cover. Locking in spring or fall slots—and scheduling interior kitchen, bath, or basement remodels during winter—keeps pricing more predictable.",
    majorMetros: [
      { metro: "New York City (5 Boroughs)", costNote: "Highest costs statewide (1.35x–1.50x) due to NYC DOB permits, COI requirements, parking/staging, and union/metro wages." },
      { metro: "Long Island & Westchester", costNote: "High suburban labor rates (1.25x–1.35x) with strict village/town permit offices and coastal wind rules." },
      { metro: "Albany & Hudson Valley", costNote: "Moderate rates (~1.10x–1.15x) with heavy focus on winterization, insulation, and older housing stock." },
      { metro: "Buffalo, Rochester & Syracuse", costNote: "Significantly more affordable (0.95x–1.05x), with strict snow-load and ice-dam protection specs." },
    ],
    localTips: [
      "In NYC, confirm whether your co-op or condo board requires a $2M–$5M Certificate of Insurance (COI) and Alteration Agreement before hiring.",
      "Check NYSERDA Clean Heat and EmPower+ incentives before replacing a furnace, AC, or water heater with a cold-climate heat pump.",
      "For pre-1978 New York homes, verify your painter or remodeler is EPA RRP lead-safe certified.",
      "Always include 2 rows of ice-and-water shield along eaves and valleys on New York roofing contracts.",
    ],
    stateFaqs: [
      {
        question: "Why do remodeling costs differ so much between NYC and Upstate New York?",
        answer:
          "NYC projects carry higher metro wages, building COI and elevator-protection rules, DOB filing fees, and tight material delivery logistics, pushing costs 30% to 50% higher than in Buffalo, Rochester, or Syracuse.",
      },
      {
        question: "Are there New York rebates for heat pumps and energy upgrades?",
        answer:
          "Yes. NYSERDA and New York utilities (Con Edison, National Grid, NYSEG, PSEG Long Island) offer substantial rebates for cold-climate heat pumps, heat pump water heaters, and air sealing when installed by participating contractors.",
      },
      {
        question: "How deep must deck and fence footings be in New York?",
        answer:
          "Most New York municipalities require footings 42 to 48 inches below grade to sit beneath the winter frost line and prevent freeze-thaw heaving.",
      },
    ],
  },
  pennsylvania: {
    slug: "pennsylvania",
    headline: "Pennsylvania HICPA Rules, Four-Season Weather & Permit Guide",
    weatherAndCode:
      "Pennsylvania homes endure hot, humid summers and freezing winters with frequent freeze-thaw cycles that stress roofs, concrete driveways, and masonry. Ice-and-water shield underlayment, proper attic ventilation, and 36-inch frost-line footings are essential under the Pennsylvania Uniform Construction Code (UCC).",
    permitAndLicensing:
      "Under the Pennsylvania Home Improvement Consumer Protection Act (HICPA), any contractor performing more than $5,000 in annual home improvement work must register with the PA Attorney General and display a PA HIC registration number on contracts. Philadelphia and Pittsburgh also maintain local municipal permit offices.",
    popularMaterials:
      "Architectural asphalt shingles, insulated vinyl and fiber cement siding, composite decking, gas furnace + central AC combos (plus cold-climate heat pumps), and LVP or refinished hardwood flooring in older brick colonials and rowhomes.",
    seasonalTiming:
      "April through November is prime exterior season. Booking interior kitchen, bathroom, or basement work in January through March often saves 5% to 10% on labor and avoids spring waitlists.",
    majorMetros: [
      { metro: "Philadelphia Metro", costNote: "Higher metro labor rates (1.10x–1.18x), strict L&I permits, and rowhome flat-roof/access considerations." },
      { metro: "Pittsburgh", costNote: "Near national baseline (~1.00x–1.05x); hillside lots and older masonry foundations can add prep work." },
      { metro: "Lehigh Valley & Harrisburg", costNote: "Competitive suburban rates (~0.98x–1.05x) with straightforward township permitting." },
      { metro: "Erie & Central PA", costNote: "Lower labor rates (0.90x–0.95x), with heavy lake-effect snow loads in northwestern counties." },
    ],
    localTips: [
      "Verify your contractor's PA HIC registration number at hicsearch.attorneygeneral.gov before signing.",
      "Under PA law, contracts over $500 must include a 3-business-day right-of-rescission notice and itemized start/completion dates.",
      "For Philadelphia rowhomes, confirm whether your flat roof uses modified bitumen, TPO, or EPDM and check parapet wall flashing.",
      "Ask about utility rebates from PECO, PPL, or Duquesne Light when upgrading HVAC or heat pump water heaters.",
    ],
    stateFaqs: [
      {
        question: "What is a Pennsylvania HIC registration number?",
        answer:
          "Pennsylvania's Home Improvement Consumer Protection Act requires home improvement contractors to register with the Attorney General and carry at least $50,000 in liability insurance. Always verify the PA HIC number on your written contract.",
      },
      {
        question: "Do I need a permit for a roof or deck in Pennsylvania?",
        answer:
          "Under the PA UCC, new decks, structural remodels, HVAC replacements, and electrical/plumbing changes require municipal permits ($100 to $500). Simple like-for-like shingle swaps may be exempt in some townships, though cities like Philadelphia enforce stricter L&I rules.",
      },
      {
        question: "How much does a home remodel cost in Philadelphia vs. Pittsburgh?",
        answer:
          "Philadelphia metro bids typically run 8% to 15% higher than Pittsburgh due to urban labor rates, parking/staging constraints, and stricter Department of Licenses and Inspections (L&I) permitting.",
      },
    ],
  },
  illinois: {
    slug: "illinois",
    headline: "Illinois Cold-Climate Codes, Chicagoland Labor & Permit Guide",
    weatherAndCode:
      "Illinois faces sub-zero winter lows, heavy wind-driven snow, and spring hailstorms. Roofing requires ice-and-water barriers along eaves, exterior concrete needs air-entrained mixes for freeze-thaw durability, and deck or fence footings must extend 42 inches below grade in northern Illinois.",
    permitAndLicensing:
      "Illinois licenses roofers statewide through the Illinois Department of Financial and Professional Regulation (IDFPR) and plumbers through IDPH. General contractor licensing and permitting are handled locally—with Chicago and collar-county suburbs enforcing stricter code reviews than downstate towns.",
    popularMaterials:
      "Class 4 impact-resistant architectural shingles, high-efficiency 96%+ AFUE gas furnaces paired with central AC, James Hardie fiber cement or insulated vinyl siding, composite decks, and waterproof LVP flooring for basements.",
    seasonalTiming:
      "Exterior trades peak from May through October. Scheduling HVAC furnace replacements in early fall and interior remodels during winter avoids emergency markups.",
    majorMetros: [
      { metro: "Chicago & Cook County", costNote: "Higher union and metro labor rates (1.15x–1.25x) plus detailed municipal permit inspections." },
      { metro: "Naperville, DuPage & Lake Counties", costNote: "Strong suburban demand (1.08x–1.15x) with strict HOA and village inspection schedules." },
      { metro: "Peoria, Bloomington & Champaign", costNote: "Near or slightly below national average (0.92x–0.98x) with lower permit fees." },
      { metro: "Southern Illinois", costNote: "Most affordable labor rates statewide (0.85x–0.92x)." },
    ],
    localTips: [
      "Always verify an Illinois roofer's active IDFPR state roofing license number (prefix 104 or 105) before signing.",
      "Check ComEd, Nicor Gas, and Peoples Gas rebates before upgrading furnaces, heat pumps, smart thermostats, or insulation.",
      "For Chicago brick bungalows and two-flats, budget extra for masonry tuckpointing, flat-roof parapet flashing, or older galvanized plumbing.",
      "Confirm 42-inch frost-line pier depths on any northern Illinois deck or fence contract.",
    ],
    stateFaqs: [
      {
        question: "Does Illinois require roofing contractors to be state-licensed?",
        answer:
          "Yes. Every roofing contractor working in Illinois must hold an active license from the Illinois Department of Financial and Professional Regulation (IDFPR), backed by surety bond and liability insurance.",
      },
      {
        question: "Why is remodeling more expensive in Chicago than downstate Illinois?",
        answer:
          "Chicagoland carries higher skilled-trade wages, stricter city and suburban permit inspections, and tighter urban staging, making projects 15% to 25% more expensive than in central or southern Illinois.",
      },
      {
        question: "What furnace efficiency is best for Illinois winters?",
        answer:
          "Most Illinois homeowners choose a 95% to 97% AFUE condensing gas furnace—or a dual-fuel heat pump + gas furnace combo—to keep winter heating bills manageable during sub-zero cold snaps.",
      },
    ],
  },
  ohio: {
    slug: "ohio",
    headline: "Ohio Home Cost Benchmarks, OCILB Licensing & Seasonal Guide",
    weatherAndCode:
      "Ohio's four-season climate brings humid summers, spring wind and hail, and freezing winters with lake-effect snow near Cleveland. Proper attic ventilation, ice-and-water shield underlayment, and basement moisture control are top priorities across Ohio homes.",
    permitAndLicensing:
      "Ohio licenses commercial HVAC, electrical, and plumbing contractors through the Ohio Construction Industry Licensing Board (OCILB), while residential contractor registration and permits ($75 to $350) are managed by county and city building departments (such as Franklin, Cuyahoga, and Hamilton counties).",
    popularMaterials:
      "Architectural asphalt shingles, pressure-treated wood and vinyl privacy fences, 95%+ AFUE gas furnaces with central AC, insulated vinyl siding, and mid-range quartz/LVP kitchen and basement upgrades.",
    seasonalTiming:
      "Ohio's affordable labor market (0.90x national baseline) stays busiest from April through October. Late fall and winter are ideal for booking interior painting, kitchen, bathroom, and basement finishing projects.",
    majorMetros: [
      { metro: "Columbus Metro", costNote: "Fast-growing market near 0.92x–0.98x national average with steady demand for remodels and roofing." },
      { metro: "Cleveland & Akron", costNote: "0.90x–0.95x baseline; lake-effect snow requires strong ice-dam protection and older-home prep." },
      { metro: "Cincinnati & Dayton", costNote: "Competitive Midwest pricing (0.88x–0.94x) with affordable municipal permit fees." },
      { metro: "Toledo & Rural Ohio", costNote: "Lowest labor rates statewide (0.82x–0.88x)." },
    ],
    localTips: [
      "Check your city or county building department's registered contractor list—Columbus, Cleveland, and Cincinnati require local registration for permitted trades.",
      "Inspect basement walls and sump pumps before finishing a basement; Ohio clay soils make perimeter drainage critical.",
      "Compare at least three written bids—Ohio's competitive trade market means quotes can vary by 20%–30% for identical materials.",
      "Ask about AEP Ohio, Duke Energy, or Columbia Gas rebates when replacing HVAC or water heaters.",
    ],
    stateFaqs: [
      {
        question: "Why are home repair costs lower in Ohio than the US average?",
        answer:
          "Ohio's lower cost of living, competitive local trade pool, and modest municipal permit fees ($75 to $350) keep installed project totals roughly 8% to 12% below the US national average.",
      },
      {
        question: "Do I need a permit for a roof or fence in Columbus, Cleveland, or Cincinnati?",
        answer:
          "Permit rules vary by municipality, but most Ohio cities require permits for new fences, decks, HVAC replacements, and structural remodels, while many also require a permit for full roof tear-offs.",
      },
      {
        question: "What is the best time of year to remodel in Ohio?",
        answer:
          "Schedule exterior work (roofing, siding, decks, driveways) between May and October, and book interior painting, kitchens, bathrooms, or basements in winter for faster contractor availability.",
      },
    ],
  },
  georgia: {
    slug: "georgia",
    headline: "Georgia Humidity Control, State Licensing & Metro Atlanta Costs",
    weatherAndCode:
      "Georgia's hot, humid summers and occasional severe thunderstorms make moisture management essential. Properly sized HVAC systems (to prevent indoor humidity), mildew-resistant exterior paints, rot-resistant decking, and adequate roof ridge ventilation are key to long-term durability.",
    permitAndLicensing:
      "Georgia requires state licensing through the Georgia Secretary of State (State Licensing Board for Residential and General Contractors) for residential work exceeding $2,500, plus state licenses for electrical, plumbing, and conditioned air (HVAC) contractors. Typical permits run $100 to $400.",
    popularMaterials:
      "Architectural asphalt shingles, fiber cement (Hardie) siding, pressure-treated pine and composite decks, high-SEER2 heat pumps and variable-speed AC units, and LVP or engineered hardwood flooring that resists summer humidity swings.",
    seasonalTiming:
      "Georgia's mild winters allow exterior roofing, fencing, and deck building nearly year-round. Booking in November through February avoids peak summer heat and spring remodeling bottlenecks.",
    majorMetros: [
      { metro: "Metro Atlanta", costNote: "Right at the US national baseline (1.00x–1.05x) with a large, competitive contractor pool." },
      { metro: "Savannah & Coastal Georgia", costNote: "Coastal wind codes, historic district review, and high humidity add 5%–12%." },
      { metro: "Augusta, Macon & Columbus", costNote: "Lower labor rates (0.88x–0.94x) and faster local permit turnaround." },
      { metro: "North Georgia Mountains", costNote: "Steep lot access and material delivery distances can add 5%–10% to exterior bids." },
    ],
    localTips: [
      "Verify residential, electrical, plumbing, and HVAC licenses at verify.sos.ga.gov before signing contracts over $2,500.",
      "Have your HVAC contractor run a Manual J load calculation—oversized AC units in Georgia cool too quickly and leave indoor air clammy.",
      "In Metro Atlanta subdivisions, submit HOA architectural requests early for fences, exterior paint, and roof shingle colors.",
      "Check Georgia Power rebates for heat pump water heaters, smart thermostats, and home energy improvements.",
    ],
    stateFaqs: [
      {
        question: "When does Georgia require a licensed residential contractor?",
        answer:
          "Georgia requires a state-licensed Residential Basic or Residential Light Commercial contractor for projects over $2,500, and separate state licenses for HVAC (conditioned air), electrical, and plumbing trades.",
      },
      {
        question: "Can you replace a roof or build a deck during winter in Georgia?",
        answer:
          "Yes. Georgia's mild winters allow roofing, fencing, and deck construction almost year-round, often with shorter wait times than spring and summer.",
      },
      {
        question: "How do Atlanta remodeling costs compare to the rest of Georgia?",
        answer:
          "Metro Atlanta pricing sits near the 1.00x US national average, while cities like Macon, Augusta, and Columbus typically run 6% to 12% lower.",
      },
    ],
  },
  "north-carolina": {
    slug: "north-carolina",
    headline: "North Carolina Licensing Rules, Coastal Wind Zones & Permit Guide",
    weatherAndCode:
      "North Carolina spans three distinct climate zones: coastal hurricane-wind counties along the Atlantic, humid Piedmont metros (Charlotte and Raleigh-Durham), and freezing mountain elevations in the west. Exterior materials must match local wind-uplift, moisture, and freeze-thaw conditions.",
    permitAndLicensing:
      "North Carolina requires a state General Contractor license (NCLBGC) for any single project costing $40,000 or more, and state licenses for plumbing, heating/HVAC, and electrical trades regardless of project size. County and city permits typically run $100 to $450.",
    popularMaterials:
      "Architectural shingles and standing seam metal, fiber cement siding, composite and pressure-treated decks, dual-fuel or all-electric heat pumps, and encapsulated crawlspaces with dehumidifiers.",
    seasonalTiming:
      "Mild Piedmont winters keep exterior crews active most of the year. Booking roofing, painting, or fencing in late fall or winter avoids spring pollen season and peak summer demand.",
    majorMetros: [
      { metro: "Charlotte Metro", costNote: "Near national average (0.98x–1.02x) with strong contractor competition and Mecklenburg County permitting." },
      { metro: "Raleigh-Durham (Research Triangle)", costNote: "Rapid population growth keeps skilled remodelers busy (1.00x–1.05x)." },
      { metro: "Asheville & Western NC", costNote: "Mountain slopes, snow loads, and narrower labor supply can add 5%–10%." },
      { metro: "Wilmington & Coastal NC", costNote: "Coastal wind-zone fasteners, salt-air hardware, and flood-zone elevation rules apply." },
    ],
    localTips: [
      "For remodels over $40,000, verify your general contractor's active license on nclbgc.org; for HVAC, plumbing, or electrical, verify their trade board license at any dollar amount.",
      "Check Duke Energy's Home Energy Improvement rebates before upgrading HVAC systems, heat pump water heaters, or attic insulation.",
      "Inspect crawlspace moisture barriers before installing new hardwood or LVP flooring—high Piedmont humidity causes unsealed subfloors to cup.",
      "In coastal counties, confirm 130+ mph wind-rated shingle nailing patterns and stainless steel exterior fasteners.",
    ],
    stateFaqs: [
      {
        question: "At what project cost does North Carolina require a licensed general contractor?",
        answer:
          "North Carolina requires a state-licensed General Contractor (NCLBGC) for any project totaling $40,000 or more. Plumbing, electrical, and HVAC contractors must be state-licensed for all permitted work regardless of cost.",
      },
      {
        question: "Are heat pumps a good choice for North Carolina homes?",
        answer:
          "Yes. North Carolina's moderate Piedmont and coastal winters make modern high-efficiency heat pumps one of the most cost-effective heating and cooling options, with dual-fuel backups popular in the western mountains.",
      },
      {
        question: "How much do building permits cost in Charlotte or Raleigh?",
        answer:
          "Standard trade permits (roofing, HVAC, water heater, fence) typically cost $100 to $450 in Charlotte and Raleigh, while full kitchen, bathroom, or basement remodels scale with total project valuation.",
      },
    ],
  },
  arizona: {
    slug: "arizona",
    headline: "Arizona UV Heat Specs, ROC Licensing & Desert Remodeling Guide",
    weatherAndCode:
      "Arizona's extreme desert heat and intense UV radiation accelerate wear on exterior paint, wood fences, and asphalt shingles, while summer monsoon storms test roof flashing and drainage. Energy-efficient cooling, radiant roof barriers, and UV-stable materials are critical in Phoenix and Tucson, whereas Flagstaff requires high-elevation snow-load specs.",
    permitAndLicensing:
      "Arizona enforces one of the clearest contractor licensing systems in the US through the Arizona Registrar of Contractors (AZ ROC). Any project over $1,000 in labor and materials (or requiring a permit) must be performed by an ROC-licensed contractor, backed by the Residential Contractors' Recovery Fund.",
    popularMaterials:
      "Concrete and clay roof tiles, reflective elastomeric coatings for flat foam roofs, stucco exteriors, block-wall or steel/vinyl fencing (wood dries and warps quickly in low desert heat), and high-SEER2 heat pumps and packaged rooftop units.",
    seasonalTiming:
      "Summer temperatures above 105°F make roofing, attic HVAC work, and exterior painting slower and harder to schedule from June through September. October through April is the ideal window for exterior and HVAC projects.",
    majorMetros: [
      { metro: "Phoenix & Scottsdale Metro", costNote: "Right at the national baseline (1.00x–1.05x) with huge contractor availability and strict city permits." },
      { metro: "Tucson", costNote: "Typically 5%–8% below Phoenix pricing; flat roofs and masonry homes are especially common." },
      { metro: "Flagstaff & Northern Arizona", costNote: "Snow-load framing, freeze-thaw concrete, and smaller trade supply add 10%–15%." },
      { metro: "Mesa, Chandler & Gilbert", costNote: "Competitive East Valley pricing (~0.98x–1.02x) with active HOA architectural standards." },
    ],
    localTips: [
      "Always verify your contractor's AZ ROC license number at roc.az.gov—using an ROC-licensed pro protects you under Arizona's Residential Contractors' Recovery Fund.",
      "For tile roofs in Phoenix or Tucson, ask whether only the underlayment needs replacement ($3.50–$6.00/sq ft) while reusing intact concrete or clay tiles.",
      "Schedule AC or heat pump replacements in spring or fall before summer heatwaves trigger emergency waitlists.",
      "Check APS and SRP utility rebates for high-efficiency HVAC systems, smart thermostats, and duct sealing.",
    ],
    stateFaqs: [
      {
        question: "Do I need an AZ ROC-licensed contractor in Arizona?",
        answer:
          "Yes. Arizona requires an active Registrar of Contractors (ROC) license for any project over $1,000 in combined labor and materials or any work requiring a building permit. Verify the license free at roc.az.gov.",
      },
      {
        question: "Can you reuse roof tiles in Arizona and only replace the underlayment?",
        answer:
          "Often yes. Concrete and clay tiles in Phoenix and Tucson can last 40 to 50+ years, while the underlying felt wears out in 18 to 25 years. Lifting the tiles and installing new synthetic underlayment saves thousands over a full tile replacement.",
      },
      {
        question: "When is the cheapest time to replace an AC unit in Phoenix?",
        answer:
          "Replacing your AC or heat pump between October and April avoids peak summer emergency demand, giving you faster installation, more contractor bids, and better seasonal promotions.",
      },
    ],
  },
};

export function getStateLocalGuide(slug?: string): StateLocalGuide | undefined {
  if (!slug) return undefined;
  return STATE_LOCAL_GUIDES[slug];
}
