import type { Metadata } from "next";
import VolunteerPage from "@/components/get-involved/VolunteerPage";

export const metadata: Metadata = {
  title: "Volunteer With Us",
  description:
    "Learn about potential volunteer roles and how to express interest in supporting Aman Mithila Seva Foundation.",
};

export default function Page() {
  return <VolunteerPage />;
}
