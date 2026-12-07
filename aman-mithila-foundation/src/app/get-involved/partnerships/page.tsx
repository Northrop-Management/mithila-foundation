
import type { Metadata } from "next";
import PartnershipPage from "@/components/get-involved/PartnershipPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Partnerships";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Explore potential institutional, community and knowledge partnerships with Aman Mithila Seva Foundation.",
  path: "/get-involved/partnerships",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/get-involved/partnerships" />
      <PartnershipPage />
    </>
  );
}
