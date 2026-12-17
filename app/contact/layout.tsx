import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Axon Studio | Start a Project",
  description:
    "Book a free call with Axon Studio to scope your custom software, automation or website project. Get a clear plan, timeline and estimate.",
  ogDescription:
    "Book a call to scope your custom software, automation or website project.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
