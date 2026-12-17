import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio | Software, Automation & Web | Axon Studio",
  description:
    "Explore the software platforms, internal tools and high-converting websites Axon Studio has built for clients across industries worldwide.",
  ogDescription:
    "Software platforms, internal tools and websites Axon Studio has built for clients worldwide.",
  path: "/portfolio",
});

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
