"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";

interface EmbedCalculatorBoxProps {
  slug: string;
  shortTitle: string;
}

export function EmbedCalculatorBox({ slug, shortTitle }: EmbedCalculatorBoxProps) {
  const [copied, setCopied] = useState(false);

  const pageUrl = `${SITE_CONFIG.url}/${slug}/`;
  const embedCode = `<iframe src="${pageUrl}" width="100%" height="780" style="border:1px solid #e5e1d8;" loading="lazy" title="${shortTitle} Cost Calculator (2027)"></iframe>\n<p style="font-size:12px;margin-top:6px;">Powered by <a href="${pageUrl}" target="_blank" rel="noopener">Arenzovia 2027 ${shortTitle} Cost Calculator</a></p>`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored in restricted environments
    }
  }

  return (
    <section className="mt-10 border border-[#E5E1D8] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#627D98]">
            For Realtors, Contractors &amp; Home Blogs
          </span>
          <h2 className="mt-1 font-serif text-lg font-semibold text-[#102A43]">
            Embed This Free 2027 {shortTitle} Calculator on Your Website
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-xs bg-[#102A43] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#C84B17]"
        >
          {copied ? "Embed Code Copied!" : "Copy Embed Code"}
        </button>
      </div>
      <pre className="mt-3 overflow-x-auto rounded-xs border border-[#E5E1D8] bg-[#FAF8F5] p-3 text-[11px] leading-relaxed text-[#334E68]">
        <code>{embedCode}</code>
      </pre>
    </section>
  );
}
