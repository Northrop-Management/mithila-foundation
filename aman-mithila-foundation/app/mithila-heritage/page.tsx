
import type { Metadata } from "next";
import HeritagePage from "@/components/heritage/HeritagePage";

export const metadata: Metadata = {
  title: "Mithila Heritage",
  description:
    "Discover Mithila's cultural heritage, traditional art, creative expression and the cultural roots that inspire Aman Mithila Seva Foundation.",
};

export default function Page() {
  return <HeritagePage />;
}