import { SITE_CONFIG } from "@/config/site";
import { getStateLocalGuide } from "@/data/state-local-guides";
import { CalculatorConfig, StatePricingData } from "@/types/calculator";

interface JsonLdProps {
  config: CalculatorConfig;
  stateData?: StatePricingData;
}

export function CalculatorJsonLd({ config, stateData }: JsonLdProps) {
  const pageUrl = stateData
    ? `${SITE_CONFIG.url}/${config.slug}/${stateData.slug}/`
    : `${SITE_CONFIG.url}/${config.slug}/`;

  const pageName = stateData
    ? `${config.shortTitle} Cost Calculator in ${stateData.name} (${SITE_CONFIG.pricingYear})`
    : config.title;

  const localGuide = getStateLocalGuide(stateData?.slug);
  const localizedDescription = stateData
    ? `Calculate ${SITE_CONFIG.pricingYear} ${config.shortTitle.toLowerCase()} costs in ${stateData.name} (${stateData.exampleCity} & statewide) with a ${stateData.multiplier.toFixed(2)}x labor index. Typical permits: ${stateData.permitRange}.`
    : config.metaDescription;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: pageName,
    url: pageUrl,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: localizedDescription,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };

  const mergedFaqs = localGuide ? [...localGuide.stateFaqs, ...config.faqs] : config.faqs;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mergedFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_CONFIG.url}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: `${config.shortTitle} Cost Calculator`,
      item: `${SITE_CONFIG.url}/${config.slug}/`,
    },
  ];

  if (stateData) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: stateData.name,
      item: pageUrl,
    });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
