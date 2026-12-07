import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Privacy Policy";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Learn how Aman Mithila Seva Foundation handles information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageStructuredData name={title} path="/privacy-policy" />
      <LegalDocumentPage
        title={title}
        intro="This policy explains what information may be processed when you visit this website or contact Aman Mithila Seva Foundation, and how that information is used."
        sections={[
        {
          heading: "Information you provide",
          content: (
            <p>
              If you use the contact form, you may provide your name, email
              address, optional phone number, enquiry type, subject and message.
              Please do not include sensitive personal, health, financial or
              account information in your message.
            </p>
          ),
        },
        {
          heading: "How information is used",
          content: (
            <p>
              The information you submit is used to review and respond to your
              enquiry and to communicate with you about the matter you raised.
              The contact form sends submissions to the foundation by email
              through Resend; the website application does not save form
              submissions in its own database.
            </p>
          ),
        },
        {
          heading: "Service providers and sharing",
          content: (
            <p>
              Website hosting and email providers may process information as
              needed to operate the site and deliver your enquiry. The
              foundation does not sell contact-form information. Information
              may also be disclosed where required by law or to protect the
              rights and security of the foundation and others.
            </p>
          ),
        },
        {
          heading: "Retention and your choices",
          content: (
            <p>
              Enquiries may be retained in email systems for as long as needed
              to respond, maintain relevant records and meet applicable
              requirements. You may contact the foundation to ask about
              information you submitted or request its correction or deletion;
              requests are handled subject to applicable law and recordkeeping
              obligations.
            </p>
          ),
        },
        {
          heading: "External websites",
          content: (
            <p>
              This website may link to third-party websites. Their privacy
              practices are governed by their own policies, which we encourage
              you to review before sharing information with them.
            </p>
          ),
        },
        ]}
      />
    </>
  );
}
