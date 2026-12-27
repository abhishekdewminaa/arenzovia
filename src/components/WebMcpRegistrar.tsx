"use client";

import { useEffect } from "react";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { getStateBySlug } from "@/data/states";
import { loadClassifieds } from "@/lib/classifieds-store";
import { calculateEstimate } from "@/lib/pricing";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

declare global {
  interface Navigator {
    modelContext?: {
      registerTool?: (tool: ModelContextTool) => void;
    };
  }
}

/**
 * Registers Arenzovia's WebMCP tools with in-browser AI agents on page load.
 */
export function WebMcpRegistrar() {
  useEffect(() => {
    const mc = typeof navigator !== "undefined" ? navigator.modelContext : undefined;
    if (!mc || typeof mc.registerTool !== "function") return;

    try {
      mc.registerTool({
        name: "estimate_home_project_cost",
        description:
          "Calculate a 2027 US home repair or remodeling cost range by project slug, size, and US state multiplier.",
        inputSchema: {
          type: "object",
          properties: {
            project_slug: {
              type: "string",
              description: "Calculator slug, e.g. roof-replacement-cost-calculator",
            },
            size: { type: "number", description: "Project size in sq ft, linear ft, or units" },
            state_slug: { type: "string", description: "US state slug, e.g. texas or california" },
            is_diy: { type: "boolean", description: "Calculate DIY material-only cost" },
          },
          required: ["project_slug"],
        },
        execute: (args) => {
          const slug = String(args.project_slug || "roof-replacement-cost-calculator");
          const config = getCalculatorBySlug(slug) ?? ALL_CALCULATORS[0];
          const stateData = args.state_slug ? getStateBySlug(String(args.state_slug)) : undefined;
          const size = typeof args.size === "number" ? args.size : config.defaultSize;
          const isDiy = Boolean(args.is_diy);
          const result = calculateEstimate({
            config,
            size,
            materialId: config.defaultMaterialId,
            regionMultiplier: stateData?.multiplier ?? 1.0,
            selectedAddonIds: config.addons.filter((a) => a.defaultEnabled).map((a) => a.id),
            isDiy,
            contingencyPct: 10,
          });
          return {
            project: config.title,
            state: stateData?.name ?? "US National Baseline",
            size,
            unit: config.unitLabel,
            subtotalLow: result.subtotalLow,
            subtotalHigh: result.subtotalHigh,
            totalLow: result.totalLow,
            totalHigh: result.totalHigh,
            midpoint: result.midpoint,
            url: `https://arenzovia.com/${config.slug}/${stateData ? `${stateData.slug}/` : ""}`,
          };
        },
      });

      mc.registerTool({
        name: "search_local_classifieds",
        description:
          "Search approved US local contractor ads, homeowner job posts, and surplus building materials.",
        inputSchema: {
          type: "object",
          properties: {
            state_slug: { type: "string", description: "Optional US state slug, e.g. texas" },
            category_slug: { type: "string", description: "Optional calculator category slug" },
          },
        },
        execute: (args) => {
          const st = args.state_slug ? String(args.state_slug).toLowerCase() : "";
          const cat = args.category_slug ? String(args.category_slug).toLowerCase() : "";
          return loadClassifieds()
            .filter((l) => l.status === "approved")
            .filter((l) => !st || l.stateSlug === st)
            .filter((l) => !cat || l.categorySlug === cat)
            .slice(0, 10);
        },
      });
    } catch {
      // Ignore if already registered or unsupported runtime
    }
  }, []);

  return null;
}
