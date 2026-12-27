import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} (${SITE_CONFIG.domain}), including analytics and Google AdSense cookie disclosures.`,
  alternates: { canonical: `${SITE_CONFIG.url}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="border border-[#E5E1D8] border-t-2 border-t-[#102A43] bg-white p-6 sm:p-10">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B5E4A]">
          Legal &amp; Privacy
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#102A43] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[#627D98]">
          Effective Date: December 27, 2026 · Applies to {SITE_CONFIG.domain}
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334E68]">
          <section>
            <h2 className="font-serif text-lg font-semibold text-[#102A43]">
              1. Information We Collect
            </h2>
            <p className="mt-1.5">
              All calculators on {SITE_CONFIG.domain} run directly inside your browser. We do not
              require account registration, phone numbers, or street addresses to use our tools, and
              we do not store your calculator inputs on our servers. If you submit a listing or
              inquiry on our Local Classifieds Marketplace, we store the contact details, listing
              text, and uploaded photos you choose to submit so buyers and sellers can connect. If
              you email us directly at {SITE_CONFIG.contactEmail}, we use your email address solely
              to reply to your inquiry.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-lg font-semibold text-[#102A43]">
              2. Cookies &amp; Google AdSense Advertising
            </h2>
            <p className="mt-1.5">
              {SITE_CONFIG.name} uses third-party advertising partners, including{" "}
              <strong className="text-[#102A43]">Google AdSense</strong>, to support free access to
              our calculators. Third-party vendors, including Google, use cookies to serve ads based
              on a user&apos;s prior visits to this website or other websites.
            </p>
            <p className="mt-2">
              <strong className="text-[#102A43]">Cookie Categories:</strong> We use (a){" "}
              <em>Essential Cookies / Local Storage</em> to remember your cookie consent preference
              and calculator state, (b) <em>Analytics Cookies</em> (Google Analytics 4) to measure
              aggregate site traffic, and (c) <em>Advertising Cookies</em> (Google AdSense) when
              active. You can choose &ldquo;Essential Only&rdquo; in our cookie banner or opt out of
              personalized advertising at any time by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1B5E4A] hover:underline"
              >
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1B5E4A] hover:underline"
              >
                aboutads.info
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-lg font-semibold text-[#102A43]">
              3. Analytics &amp; Log Data
            </h2>
            <p className="mt-1.5">
              We may use privacy-conscious aggregate analytics (such as Google Analytics / Search
              Console) to understand which calculators are most helpful, diagnose broken pages, and
              improve site performance. Standard web server logs may temporarily record IP
              addresses, browser type, and referring pages for security and spam prevention.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-lg font-semibold text-[#102A43]">
              4. Your Privacy Rights
            </h2>
            <p className="mt-1.5">
              Depending on your US state of residence (including California under CCPA/CPRA), you may
              request information about any personal data collected or ask us to delete email
              correspondence by contacting{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-[#1B5E4A] hover:underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
