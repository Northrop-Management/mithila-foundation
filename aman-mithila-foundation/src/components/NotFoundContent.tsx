"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <section className="container mx-auto px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#772523]">
        404
      </p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-[#351629]">
        {t("Page not found")}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-[#735A53]">
        {t("The page may have moved or the address may be incorrect.")}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-[#772523] px-6 py-3 font-semibold text-white hover:bg-[#5f1d1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5BE3F]"
      >
        {t("Return to home")}
      </Link>
    </section>
  );
}
