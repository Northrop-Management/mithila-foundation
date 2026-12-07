import type { Metadata } from "next";
import ProgrammesPage from "@/components/programmes/ProgrammesPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Programmes";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Explore the proposed programmes and community initiatives of Aman Mithila Seva Foundation.",
  path: "/programmes",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/programmes" />
      <ProgrammesPage />
    </>
  );
}
