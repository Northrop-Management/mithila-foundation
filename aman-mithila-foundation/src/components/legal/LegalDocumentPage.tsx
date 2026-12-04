import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

type LegalSection = {
  heading: string;
  content: ReactNode;
};

type LegalDocumentPageProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalDocumentPage({
  title,
  intro,
  sections,
}: LegalDocumentPageProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#FCF6E9] px-5 py-16 sm:px-8 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-32 -z-10 size-[420px] rounded-full border border-[#C49A52]/20"
      />
      <div className="mx-auto max-w-[860px]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#80533D] transition-colors hover:text-[#492C40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49A52]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>

        <header className="mt-10 border-b border-[#DCCDBB] pb-8 sm:mt-14 sm:pb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#946B42]">
            Aman Mithila Seva Foundation
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-[#402039]">
            {title}
          </h1>
          <p className="mt-5 max-w-[68ch] text-base leading-8 text-[#74696A]">
            {intro}
          </p>
          <p className="mt-4 text-xs font-medium text-[#81736F]">
            Last updated: December 4, 2026
          </p>
        </header>

        <div className="divide-y divide-[#E5D9C8]">
          {sections.map((section, index) => (
            <section key={section.heading} className="py-7 sm:py-8">
              <h2 className="font-serif text-2xl font-semibold text-[#492C40] sm:text-[28px]">
                {String(index + 1).padStart(2, "0")}. {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-[15px] leading-8 text-[#74696A]">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-5 border-t border-[#DCCDBB] pt-7 text-sm leading-7 text-[#74696A]">
          Questions about this page? Please{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#80533D] underline decoration-[#C49A52] underline-offset-4 hover:text-[#492C40]"
          >
            contact the foundation
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
