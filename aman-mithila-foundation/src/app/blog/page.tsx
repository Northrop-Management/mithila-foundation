import type { Metadata } from "next";
import BlogPage from "@/components/blog/BlogPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Blog & News";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Read articles and updates about social welfare, education, healthcare, women's welfare and Mithila heritage.",
  path: "/blog",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/blog" />
      <BlogPage />
    </>
  );
}
