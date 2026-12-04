
// src/app/about/page.tsx

import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Learn about Aman Mithila Seva Foundation, its identity, vision, mission, leadership and commitment to social welfare across India.",
};

export default function Page() {
  return <AboutPage />;
}
