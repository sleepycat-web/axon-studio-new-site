import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Axon Studio | Our Story & Approach",
  description:
    "Learn how Axon Studio works, what drives us, and the thinking behind the software, automation and websites we build for businesses worldwide.",
  ogDescription:
    "How Axon Studio works, what drives us, and the thinking behind the systems we build.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
