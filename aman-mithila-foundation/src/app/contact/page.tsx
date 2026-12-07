
import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Contact Us";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Get in touch with Aman Mithila Seva Foundation for enquiries, volunteering and partnerships.",
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <PageStructuredData name={title} path="/contact" />
      <ContactPage />
    </>
  );
}