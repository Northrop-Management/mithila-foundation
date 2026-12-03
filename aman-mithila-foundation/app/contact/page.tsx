
import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | Aman Mithila Seva Foundation",
  description:
    "Get in touch with Aman Mithila Seva Foundation for enquiries, volunteering and partnerships.",
};

export default function Page() {
  return <ContactPage />;
}