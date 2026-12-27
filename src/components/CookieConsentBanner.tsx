"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "arenzovia_cookie_consent_v1";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      } else if (saved === "granted" && typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
          analytics_storage: "granted",
        });
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  function handleChoice(choice: "granted" | "denied") {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        ad_storage: choice,
        ad_user_data: choice,
        ad_personalization: choice,
        analytics_storage: choice,
      });
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#111827] bg-white px-6 py-4 shadow-lg lg:px-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-[#374151] sm:text-sm">
          We use essential cookies to run our calculators and optional analytics/advertising cookies
          (Google Analytics &amp; AdSense) to keep Arenzovia free. Read our{" "}
          <Link href="/privacy-policy/" className="font-semibold text-[#111827] underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms/" className="font-semibold text-[#111827] underline">
            Terms of Use
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleChoice("denied")}
            className="rounded-xs border border-[#D8D3C8] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#111827] transition-colors hover:border-[#111827]"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("granted")}
            className="rounded-xs bg-[#111827] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#C84B17]"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
