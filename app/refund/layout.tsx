import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

export const metadata: Metadata = pageMetadata({
  title: "Refund Policy | Axon Studio",
  description:
    "Explore our straightforward refund policy at Axon Studio. Learn how we ensure satisfaction and handle refunds with transparency.",
  ogDescription:
    "How Axon Studio handles refunds, clearly and transparently.",
  path: "/refund",
});

export default function RefundLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
