import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Dhasu Event Organiser",
      title: `${title} | Dhasu Event Organiser`,
      description,
      url: absoluteUrl(path),
      images: [{ url: absoluteUrl("/og-image.svg"), width: 1200, height: 630, alt: "Dhasu Event Organiser — Make the moment matter" }]
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Dhasu Event Organiser`,
      description,
      images: [absoluteUrl("/og-image.svg")]
    }
  };
}
