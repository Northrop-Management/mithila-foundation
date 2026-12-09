
import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import SiteStructuredData from "@/components/seo/SiteStructuredData";
import { ORGANIZATION_NAME, SITE_URL } from "@/lib/seo";
import {
  Cormorant_Garamond,
  DM_Sans,
} from "next/font/google";

import "./globals.css";

const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  icons: {
    icon: [
      {
        url: "/favicon.png",
        sizes: "576x576",
        type: "image/png",
      },
    ],
  },
  title: {
    default: ORGANIZATION_NAME,
    template: "%s | Aman Mithila Seva Foundation",
  },
  description:
    "Aman Mithila Seva Foundation is dedicated to supporting healthcare, education, child welfare, women's welfare and social development across India.",
  keywords: [
    "Aman Mithila Seva Foundation",
    "Nonprofit Foundation India",
    "Healthcare",
    "Education",
    "Child Welfare",
    "Women's Welfare",
    "Social Development",
  ],
  openGraph: {
    type: "website",
    siteName: ORGANIZATION_NAME,
    locale: "en_IN",
    title: ORGANIZATION_NAME,
    description:
      "Aman Mithila Seva Foundation works towards social development through healthcare, education, child welfare, women's welfare and community services.",
    images: [
      {
        url: "/images/social/foundation-open-graph.jpg",
        alt: "Community members gathered outdoors for a community meeting.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ORGANIZATION_NAME,
    description:
      "Aman Mithila Seva Foundation works towards social development through healthcare, education, child welfare, women's welfare and community services.",
    images: ["/images/social/foundation-open-graph.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} bg-background [color:var(--text-primary)] font-sans [font-size:16px] [line-height:1.7] overflow-x-hidden [&_button]:cursor-pointer selection:bg-[var(--accent-light)] selection:text-[var(--primary-dark)]`}
      >
        <SiteStructuredData />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
