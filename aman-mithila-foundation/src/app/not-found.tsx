import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Aman Mithila Seva Foundation" },
  description: "The requested page could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container mx-auto px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#772523]">
        404
      </p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-[#351629]">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-[#735A53]">
        The page may have moved or the address may be incorrect.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-[#772523] px-6 py-3 font-semibold text-white hover:bg-[#5f1d1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5BE3F]"
      >
        Return to home
      </Link>
    </section>
  );
}
