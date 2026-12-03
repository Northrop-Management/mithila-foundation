import type { Metadata } from "next";
import ProgrammesPage from "@/components/programmes/ProgrammesPage";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Explore the proposed programmes and community initiatives of Aman Mithila Seva Foundation.",
};

export default function Page() {
  return <ProgrammesPage />;
}
