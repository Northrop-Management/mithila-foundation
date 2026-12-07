
import type { Metadata } from "next";
import HomePages from "@/components/home/HomePages";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata, ORGANIZATION_NAME } from "@/lib/seo";
// import HomePage from "@/components/home/HomePages";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: ORGANIZATION_NAME,
    description:
      "Discover Aman Mithila Seva Foundation's work towards healthcare, education, child welfare, women's welfare and community development.",
    path: "/",
  }),
  title: { absolute: ORGANIZATION_NAME },
};

export default function Page() {
  return (
    <>
      <PageStructuredData name={ORGANIZATION_NAME} path="/" />
      <HomePages />
    </>
  );
}
