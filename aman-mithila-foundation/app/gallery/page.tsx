
import type { Metadata } from "next";
import GalleryPage from "@/components/gallery/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the visual gallery and cultural heritage section of Aman Mithila Seva Foundation.",
};

export default function Page() {
  return <GalleryPage />;
}
