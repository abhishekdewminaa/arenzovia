import { NextRequest, NextResponse } from "next/server";

const AGENT_LINK_HEADER =
  '<https://arenzovia.com/llms.txt>; rel="describedby"; type="text/plain", <https://arenzovia.com/sitemap.xml>; rel="sitemap"; type="application/xml", <https://arenzovia.com/.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"';

const HOMEPAGE_MARKDOWN = `# Arenzovia — 2027 US Home Repair & Remodeling Cost Calculators

> Plan your home project with real 2027 numbers. 15 itemized US cost calculators, 50-state labor multipliers (0.80x–1.30x), DIY vs. Pro comparisons, and a 50-state Local Classifieds Marketplace.

## 2027 Master US Home Cost Overview

| Project | Category | 2027 Typical Range | Unit Benchmark | Timeline |
| --- | --- | --- | --- | --- |
| [Roof Replacement](https://arenzovia.com/roof-replacement-cost-calculator/) | Exterior | $6,000 – $30,000 | $4.11 – $5.95 / sq ft | 1–4 days |
| [Fence Installation](https://arenzovia.com/fence-installation-cost-calculator/) | Exterior | $2,550 – $9,000 | $15 – $55 / linear ft | 2–4 days |
| [Deck Building](https://arenzovia.com/deck-building-cost-calculator/) | Exterior | $4,000 – $20,000 | $22 – $55 / sq ft | 2–4 weeks |
| [Siding Replacement](https://arenzovia.com/siding-replacement-cost-calculator/) | Exterior | $9,000 – $28,000 | $5.50 – $14.00 / sq ft | 1–2 weeks |
| [Window Replacement](https://arenzovia.com/window-replacement-cost-calculator/) | Exterior | $5,500 – $14,000 | $550 – $1,250 / window | 1–3 days |
| [Driveway Replacement](https://arenzovia.com/driveway-replacement-cost-calculator/) | Exterior | $3,600 – $12,000 | $6 – $16 / sq ft | 2–5 days |
| [Gutter Installation](https://arenzovia.com/gutter-installation-cost-calculator/) | Exterior | $1,000 – $3,600 | $6 – $15 / linear ft | 1 day |
| [Interior Painting](https://arenzovia.com/interior-painting-cost-calculator/) | Interior | $4,000 – $13,500 | $2.00 – $6.75 / sq ft | 3–6 days |
| [Kitchen Remodel](https://arenzovia.com/kitchen-remodel-cost-calculator/) | Interior | $15,000 – $60,000 | $125 – $350 / sq ft | 2 weeks – 4 months |
| [Bathroom Remodel](https://arenzovia.com/bathroom-remodel-cost-calculator/) | Interior | $8,000 – $35,000 | $150 – $400 / sq ft | 2–6 weeks |
| [Flooring Replacement](https://arenzovia.com/flooring-replacement-cost-calculator/) | Interior | $3,000 – $25,000 | $5 – $14 / sq ft | 1–2 weeks |
| [Basement Finishing](https://arenzovia.com/basement-finishing-cost-calculator/) | Interior | $15,000 – $65,000 | $25 – $65 / sq ft | 1–3 months |
| [HVAC & AC Replacement](https://arenzovia.com/hvac-replacement-cost-calculator/) | Systems | $7,000 – $15,000 | ~$3,200 – $4,800 / ton | 1–3 days |
| [Whole-Home Lighting](https://arenzovia.com/home-lighting-cost-calculator/) | Systems | $800 – $8,000 | $150 – $350 / fixture | 2–5 days |
| [Water Heater Replacement](https://arenzovia.com/water-heater-replacement-cost-calculator/) | Systems | $1,400 – $4,800 | $1,400 – $2,600 (50-gal) | Half day – 1 day |

## Local Classifieds & Contact

- Browse local contractors, homeowner jobs & surplus materials: https://arenzovia.com/classifieds/
- Upgrade plans: Standard ($0 / 45 days), Featured Placement ($29/mo), Pro Bundle ($49/mo) at https://arenzovia.com/classifieds/pricing/
- Contact Editorial Team: mailto:hello@arenzovia.com
- Full agent directory: https://arenzovia.com/llms.txt
`;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = request.headers.get("accept") ?? "";

  // Serve Markdown representation directly when an AI agent requests Accept: text/markdown on homepage
  if (pathname === "/" && accept.toLowerCase().includes("text/markdown")) {
    return new NextResponse(HOMEPAGE_MARKDOWN, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Link": AGENT_LINK_HEADER,
        "Vary": "Accept",
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set("Link", AGENT_LINK_HEADER);
  response.headers.set("Vary", "Accept");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: ["/", "/((?!_next/static|_next/image|images|favicon.ico).*)"],
};
