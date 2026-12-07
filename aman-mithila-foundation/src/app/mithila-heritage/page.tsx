
import type { Metadata } from "next";
import HeritagePage from "@/components/heritage/HeritagePage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Mithila Heritage";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Discover Mithila's cultural heritage, traditional art, creative expression and the cultural roots that inspire Aman Mithila Seva Foundation.",
  path: "/mithila-heritage",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/mithila-heritage" />
      <HeritagePage />
    </>
  );
}