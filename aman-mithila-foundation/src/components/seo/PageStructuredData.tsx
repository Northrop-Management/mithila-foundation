import { SITE_URL } from "@/lib/seo";
import JsonLd from "./JsonLd";

const breadcrumbLabels: Record<string, string> = {
  about: "Who We Are",
  blog: "Blog & News",
  contact: "Contact",
  gallery: "Gallery",
  "get-involved": "Get Involved",
  "mithila-heritage": "Mithila Heritage",
  "our-work": "What We Do",
  programmes: "Programmes",
};

export default function PageStructuredData({
  name,
  path,
}: {
  name: string;
  path: string;
}) {
  const segments = path.split("/").filter(Boolean);
  const breadcrumbs = [{ name: "Home", url: SITE_URL.href }];
  let currentPath = "";

  for (const segment of segments.slice(0, -1)) {
    currentPath += `/${segment}`;
    breadcrumbs.push({
      name: breadcrumbLabels[segment] ?? segment,
      url:
        segment === "our-work"
          ? new URL("/programmes", SITE_URL).href
          : new URL(currentPath, SITE_URL).href,
    });
  }

  if (path !== "/") {
    breadcrumbs.push({
      name,
      url: new URL(path, SITE_URL).href,
    });
  }

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            name,
            url: new URL(path, SITE_URL).href,
            inLanguage: "en-IN",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: item.url,
            })),
          },
        ],
      }}
    />
  );
}
