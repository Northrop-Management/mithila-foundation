import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { programmes } from "@/data/programmes";
import { SITE_URL } from "@/lib/seo";

const staticPaths = [
  "/",
  "/about",
  "/programmes",
  "/mithila-heritage",
  "/blog",
  "/gallery",
  "/get-involved",
  "/get-involved/volunteer",
  "/get-involved/partnerships",
  "/get-involved/donate",
  "/contact",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicPaths = [
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...programmes.map((programme) => `/our-work/${programme.slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
