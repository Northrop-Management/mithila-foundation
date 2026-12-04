
import type { Metadata } from "next";
import PartnershipPage from "@/components/get-involved/PartnershipPage";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Explore potential institutional, community and knowledge partnerships with Aman Mithila Seva Foundation.",
};

export default function Page() {
  return <PartnershipPage />;
}
