
import type { Metadata } from "next";
import DonatePage from "@/components/get-involved/DonatePage";

export const metadata: Metadata = {
  title: "Donation Information",
  description:
    "Read important information about supporting Aman Mithila Seva Foundation and its social welfare objectives.",
};

export default function Page() {
  return <DonatePage />;
}
