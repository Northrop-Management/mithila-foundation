
import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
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
  title: {
    default: "Aman Mithila Seva Foundation",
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
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
