import type { Metadata } from "next";
import VolunteerPage from "@/components/get-involved/VolunteerPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Volunteer With Us";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Learn about potential volunteer roles and how to express interest in supporting Aman Mithila Seva Foundation.",
  path: "/get-involved/volunteer",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/get-involved/volunteer" />
      <VolunteerPage />
    </>
  );
}
