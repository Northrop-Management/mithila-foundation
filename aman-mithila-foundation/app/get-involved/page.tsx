
import type { Metadata } from "next";
import GetInvolvedPage from "@/components/get-involved/GetInvolvedPage";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Explore ways to support Aman Mithila Seva Foundation through volunteering, partnerships and responsible contributions.",
};

export default function Page() {
  return <GetInvolvedPage />;
}
