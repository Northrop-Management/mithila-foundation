
import type { Metadata } from "next";
import GetInvolvedPage from "@/components/get-involved/GetInvolvedPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Get Involved";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Explore ways to support Aman Mithila Seva Foundation through volunteering, partnerships and responsible contributions.",
  path: "/get-involved",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/get-involved" />
      <GetInvolvedPage />
    </>
  );
}
