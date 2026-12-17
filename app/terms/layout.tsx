import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions | Axon Studio",
  description:
    "Discover our clear and comprehensive terms of service at Axon Studio. Learn about our commitment to transparency and client satisfaction.",
  ogDescription:
    "The terms that govern working with Axon Studio, written clearly and transparently.",
  path: "/terms",
});

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
