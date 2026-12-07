

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgrammeDetailPage from "@/components/programmes/ProgrammeDetailPage";
import JsonLd from "@/components/seo/JsonLd";
import { getProgramme, programmes } from "@/data/programmes";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programmes.map((programme) => ({
    slug: programme.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);

  if (!programme) {
    return {
      title: "Programme Not Found",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: programme.title,
    description: programme.description,
    path: `/our-work/${programme.slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const programme = getProgramme(slug);

  if (!programme) {
    notFound();
  }

  const pageUrl = new URL(`/our-work/${programme.slug}`, SITE_URL).href;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: programme.title,
              description: programme.description,
              url: pageUrl,
              inLanguage: "en-IN",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { name: "Home", item: SITE_URL.href },
                {
                  name: "What We Do",
                  item: new URL("/programmes", SITE_URL).href,
                },
                { name: programme.title, item: pageUrl },
              ].map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                ...item,
              })),
            },
          ],
        }}
      />
      <ProgrammeDetailPage programme={programme} />
    </>
  );
}
