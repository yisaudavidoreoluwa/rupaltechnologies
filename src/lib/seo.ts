import type { Metadata } from "next";
import { getAbsoluteUrl, siteConfig } from "./site-config";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  type = "website",
  publishedTime,
  modifiedTime,
  image = "/opengraph-image",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = getAbsoluteUrl(path);
  const ogImageUrl = image.startsWith("http") ? image : getAbsoluteUrl(image);

  const defaultKeywords = [
    "Rupal Technologies Limited",
    "software engineering Lagos",
    "software development company Nigeria",
    "enterprise software solutions",
    "AI and automation Nigeria",
    "cloud solutions Lagos",
    "UI UX design agency Nigeria",
    "technology consulting Africa",
    "database solutions",
  ];

  const mergedKeywords = Array.from(new Set([...keywords, ...defaultKeywords]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: canonicalUrl,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.name}`,
        },
      ],
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: [siteConfig.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
