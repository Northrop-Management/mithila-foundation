import type { Metadata } from "next";
import BlogPage from "@/components/blog/BlogPage";

export const metadata: Metadata = {
  title: "Blog & News",
  description:
    "Read articles and updates about social welfare, education, healthcare, women's welfare and Mithila heritage.",
};

export default function Page() {
  return <BlogPage />;
}
