import type { Metadata } from "next";

export const SITE_URL = "https://axonstudio.in";
export const OG_IMAGE = `${SITE_URL}/assets/og/axon-studio-og.png`;
export const OG_IMAGE_ALT = "Axon Studio: We build the systems your business runs on";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  ogDescription?: string;
};

// Next.js replaces (not merges) openGraph/twitter from parent layouts,
// so every page must declare its own full set or it inherits the root's.
export function pageMetadata({
  title,
  description,
  path,
  ogDescription = description,
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: ogDescription,
      url,
      siteName: "Axon Studio",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      creator: "@WebAxon",
      title,
      description: ogDescription,
      images: [OG_IMAGE],
    },
  };
}
