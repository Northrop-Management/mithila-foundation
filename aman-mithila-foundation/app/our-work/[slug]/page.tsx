

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgrammeDetailPage from "@/components/programmes/ProgrammeDetailPage";
import { getProgramme, programmes } from "@/src/data/programmes";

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
    return { title: "Programme Not Found" };
  }

  return {
    title: programme.title,
    description: programme.description,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const programme = getProgramme(slug);

  if (!programme) {
    notFound();
  }

  return <ProgrammeDetailPage programme={programme} />;
}
