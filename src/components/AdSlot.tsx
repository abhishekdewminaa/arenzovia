"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/config/site";

interface AdSlotProps {
  slotId?: string;
  position: "post-calculator" | "in-article" | "pre-faq";
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * AdSense-safe ad container:
 * - Renders NOTHING when NEXT_PUBLIC_ADSENSE_CLIENT is unset (zero empty boxes or CLS).
 * - Never placed between calculator inputs and results.
 */
export function AdSlot({ slotId = "", position }: AdSlotProps) {
  const client = SITE_CONFIG.adsenseClient;

  useEffect(() => {
    if (!client) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not yet loaded or blocked
    }
  }, [client]);

  if (!client) {
    return null;
  }

  return (
    <div
      className="no-print my-8 flex flex-col items-center justify-center border border-[#E5E1D8] bg-[#F3F1EC] p-3 text-center"
      data-ad-position={position}
    >
      <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#627D98]">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block min-h-[100px] w-full"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
