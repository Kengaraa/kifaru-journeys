import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getImage, type ImageKey } from "@/data/images";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: ImageKey;
  type?: "website" | "article";
}

/** Consistent title, canonical URL, Open Graph and Twitter metadata for every page. */
export function buildMetadata({
  title,
  description,
  path,
  image = "hero",
  type = "website",
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = getImage(image, 1200);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [{ url: ogImage.src, width: 1200, alt: ogImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage.src],
    },
  };
}
