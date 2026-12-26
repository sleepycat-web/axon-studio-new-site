import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Axon Studio",
  description:
    "Axon Studio's privacy policy explains what information we collect, how we use it, and how we handle your data with transparency and care.",
  ogDescription:
    "What information Axon Studio collects, how we use it, and how your data is handled.",
  path: "/privacy",
});

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
