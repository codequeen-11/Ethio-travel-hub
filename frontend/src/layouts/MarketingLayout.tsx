
import type { ReactNode } from "react";

import { Navbar } from "#/components/marketing/Navbar/Navbar";
import { Footer } from "#/components/marketing/Footer/Footer";

interface MarketingLayoutProps {
  children: ReactNode;
}

export function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}