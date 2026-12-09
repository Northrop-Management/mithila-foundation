import { ORGANIZATION_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": new URL("/#organization", SITE_URL).href,
      name: ORGANIZATION_NAME,
      alternateName: "Aman Mithila",
      url: SITE_URL.href,
      logo: {
        "@type": "ImageObject",
        url: new URL("/images/brand/foundation-favicon.png", SITE_URL).href,
      },
      description:
        "A Section 8 social welfare organization rooted in Mithila, India, working across healthcare, education, child welfare, women's welfare and community development.",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      knowsAbout: [
        "Social welfare",
        "Community development",
        "Healthcare awareness",
        "Education",
        "Child welfare",
        "Women's welfare",
        "Mithila heritage",
      ],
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
