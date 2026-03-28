import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export function makeMetadata(
  title: string,
  description: string,
  path: string,
  image = "/og/home-og.jpg"
): Metadata {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.poweroneme.com";
  const canonical = `${base}${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}
