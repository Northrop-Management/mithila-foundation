
import type { Metadata } from "next";
import HomePages from "@/components/home/HomePages";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata, ORGANIZATION_NAME } from "@/lib/seo";
// import HomePage from "@/components/home/HomePages";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: `${ORGANIZATION_NAME} | Official Website`,
    description:
      "Aman Mithila Seva Foundation (Aman Mithila) is a Section 8 social welfare organization rooted in Mithila, India, working across healthcare, education, child and women's welfare, and community development.",
    path: "/",
  }),
  title: { absolute: `${ORGANIZATION_NAME} | Official Website` },
};

export default function Page() {
  return (
    <>
      <PageStructuredData name={ORGANIZATION_NAME} path="/" />
      <HomePages />
    </>
  );
}
