
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticlePage from "@/components/blog/BlogArticlePage";
import JsonLd from "@/components/seo/JsonLd";
import { blogPosts, getBlogPost } from "@/data/blog";
import {
  createPageMetadata,
  ORGANIZATION_NAME,
  SITE_URL,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: new URL(post.image, SITE_URL).href,
    imageAlt: post.title,
    type: "article",
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const articleUrl = new URL(`/blog/${post.slug}`, SITE_URL).href;
  const breadcrumbItems = [
    { name: "Home", item: SITE_URL.href },
    { name: "Blog & News", item: new URL("/blog", SITE_URL).href },
    { name: post.title, item: articleUrl },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: post.title,
              url: articleUrl,
              inLanguage: "en-IN",
            },
            {
              "@type": "Article",
              headline: post.title,
              description: post.excerpt,
              image: post.image,
              author: {
                "@type": "Organization",
                name: ORGANIZATION_NAME,
              },
              publisher: {
                "@type": "Organization",
                name: ORGANIZATION_NAME,
                url: SITE_URL.href,
              },
              mainEntityOfPage: articleUrl,
              inLanguage: "en-IN",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbItems.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                item: item.item,
              })),
            },
          ],
        }}
      />
      <BlogArticlePage post={post} />
    </>
  );
}
