import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the Arenzovia team with 2027 US pricing feedback, new calculator suggestions, or partnership inquiries.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="border border-[#E5E1D8] border-t-2 border-t-[#102A43] bg-white p-6 sm:p-10">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
          Contact {SITE_CONFIG.name}
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#102A43] sm:text-4xl">
          Contact Our Editorial Team
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#334E68] sm:text-base">
          Have a suggestion for a new home cost calculator, spotted a local 2027 material price
          shift, or need to reach our research desk? We review every message.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-[#E5E1D8] bg-[#FAF9F6] p-5">
            <Mail className="h-5 w-5 text-[#1B5E4A]" />
            <h2 className="mt-3 text-sm font-bold text-[#102A43]">Editorial &amp; Support Email</h2>
            <p className="mt-1 text-xs text-[#486581]">
              For pricing updates, corrections, or general questions:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="mt-2 inline-block text-sm font-bold text-[#1B5E4A] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <div className="border border-[#E5E1D8] bg-[#FAF9F6] p-5">
            <MessageSquare className="h-5 w-5 text-[#1B5E4A]" />
            <h2 className="mt-3 text-sm font-bold text-[#102A43]">Request a New Calculator</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#486581]">
              Include the project type, your US state, and key materials you want compared. We
              prioritize the most requested homeowner tools.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 border-l-2 border-[#D4A039] bg-[#FAF9F6] p-4 text-xs text-[#486581]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#102A43]" />
          <p>
            <strong className="text-[#102A43]">Please note:</strong> {SITE_CONFIG.name} is an
            independent educational cost-estimation publication, not a licensed contracting firm.
            For binding project bids, permits, or structural advice, consult licensed contractors in
            your US city or county.
          </p>
        </div>
      </article>
    </div>
  );
}
