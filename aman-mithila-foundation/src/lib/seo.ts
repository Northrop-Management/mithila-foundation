import type { Metadata } from "next";

export const SITE_URL = new URL("https://aman-mithila-foundation.vercel.app");
export const ORGANIZATION_NAME = "Aman Mithila Seva Foundation";
const DEFAULT_SOCIAL_IMAGE = "/images/homepage/herosection/HeroSection1.jpg";
const DEFAULT_SOCIAL_IMAGE_ALT =
  "Community members gathered outdoors for a community meeting.";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
}: PageMetadataInput): Metadata {
  const imageMetadata = [
    {
      url: image ?? DEFAULT_SOCIAL_IMAGE,
      alt: imageAlt ?? DEFAULT_SOCIAL_IMAGE_ALT,
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: ORGANIZATION_NAME,
      locale: "en_IN",
      type,
      images: imageMetadata,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageMetadata,
    },
  };
}

export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
