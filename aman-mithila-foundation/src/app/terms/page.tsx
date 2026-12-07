import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const title = "Terms & Conditions";
export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "Read the terms for using the Aman Mithila Seva Foundation website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageStructuredData name={title} path="/terms" />
      <LegalDocumentPage
        title={title}
        intro="By accessing this website, you agree to use it responsibly and in accordance with these terms. If you do not agree, please discontinue use of the site."
        sections={[
        {
          heading: "Website information",
          content: (
            <p>
              This website shares general information about Aman Mithila Seva
              Foundation and its areas of interest. Programme areas, objectives
              and activities described here are proposed or planned and should
              not be taken as confirmation that a project has been completed,
              that a service is available, or that a particular outcome is
              guaranteed.
            </p>
          ),
        },
        {
          heading: "Acceptable use",
          content: (
            <p>
              You may use the website only for lawful purposes. Do not attempt
              to disrupt its operation, gain unauthorised access to its systems,
              or use its forms to submit unlawful, misleading, abusive or
              harmful material.
            </p>
          ),
        },
        {
          heading: "Enquiries and donations",
          content: (
            <p>
              Sending an enquiry does not create a partnership, volunteer
              placement, donation arrangement or other formal relationship.
              Online donations are not currently enabled on this website. Do
              not send payment-card or banking details through the contact form.
            </p>
          ),
        },
        {
          heading: "Content and external links",
          content: (
            <p>
              Website text, branding, images and other materials may be
              protected by intellectual-property rights. Do not reproduce or
              use them in a way that infringes applicable rights. Links to
              third-party websites are provided for convenience; the foundation
              does not control and is not responsible for their content or
              practices.
            </p>
          ),
        },
        {
          heading: "Accuracy and availability",
          content: (
            <p>
              We aim to keep website information useful and current, but it may
              be incomplete or change without notice. The site may occasionally
              be unavailable for maintenance or other reasons. Please contact
              the foundation directly before relying on information for an
              important decision.
            </p>
          ),
        },
        {
          heading: "Updates to these terms",
          content: (
            <p>
              These terms may be updated as the website or its services change.
              The latest version will be published on this page and applies
              from the date it is posted.
            </p>
          ),
        },
        ]}
      />
    </>
  );
}
