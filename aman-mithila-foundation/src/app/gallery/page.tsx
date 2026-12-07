
import type { Metadata } from "next";
import GalleryPage from "@/components/gallery/GalleryPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Gallery";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Explore the visual gallery and cultural heritage section of Aman Mithila Seva Foundation.",
  path: "/gallery",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/gallery" />
      <GalleryPage />
    </>
  );
}
