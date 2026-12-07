import { ORGANIZATION_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": new URL("/#organization", SITE_URL).href,
      name: ORGANIZATION_NAME,
      url: SITE_URL.href,
      description:
        "A community-focused foundation working toward social development through healthcare, education, child welfare, women's welfare and social services.",
    },
    {
      "@type": "WebSite",
      "@id": new URL("/#website", SITE_URL).href,
      url: SITE_URL.href,
      name: ORGANIZATION_NAME,
      publisher: { "@id": new URL("/#organization", SITE_URL).href },
      inLanguage: "en-IN",
    },
  ],
};

export default function SiteStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
    />
  );
}
