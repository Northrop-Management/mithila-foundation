
import type { Metadata } from "next";
import DonatePage from "@/components/get-involved/DonatePage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Donation Information";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Read important information about supporting Aman Mithila Seva Foundation and its social welfare objectives.",
  path: "/get-involved/donate",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/get-involved/donate" />
      <DonatePage />
    </>
  );
}
