
// src/app/about/page.tsx

import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Who We Are";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Learn about Aman Mithila Seva Foundation, its identity, vision, mission, leadership and commitment to social welfare across India.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/about" />
      <AboutPage />
    </>
  );
}
