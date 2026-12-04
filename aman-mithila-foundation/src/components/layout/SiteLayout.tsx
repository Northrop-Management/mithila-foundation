
import type { ReactNode } from "react";

import Header from "./Header";
import Footer from "./Footer";
import { LanguageProvider } from "@/lib/i18n";

export default function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LanguageProvider>
      <Header />

      <main>{children}</main>

      <Footer />
    </LanguageProvider>
  );
}
