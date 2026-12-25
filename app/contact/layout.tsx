import type { Metadata } from "next";
import { pageMetadata } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Axon Studio | Tell Us What's Slowing You Down",
  description:
    "Book a free 30-minute call. You get a full operations audit, a systems plan, an itemised estimate and our SOP to Software playbook.",
  ogDescription:
    "A full operations audit, a systems plan, an itemised estimate and our SOP to Software playbook.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
