import type { Metadata } from "next";

export const SITE_URL = "https://www.hamsadev.com";
export const SITE_NAME = "Hamsa Chembakath Portfolio";
export const SITE_TITLE =
  "Hamsa Chembakath | Senior Frontend & Full-Stack Engineer";
export const TWITTER_HANDLE = "@hamzamongam";
export const PERSON_NAME = "Hamsa Chembakath";
// Stable JSON-LD identifiers so every page's schema points at the same entities.
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SITE_DESCRIPTION =
  "Senior Frontend & Full-Stack Engineer (React, Next.js, TanStack Start, TypeScript) with 7+ years building scalable SaaS products, e-commerce platforms, and fast web apps. Open to Remote & Relocation.";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/opengraph-image",
): Metadata {
  const url = new URL(path, SITE_URL).href;
  const imageUrl = new URL(image, SITE_URL).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      // Page-level twitter metadata replaces the layout's, so repeat the handle here.
      creator: TWITTER_HANDLE,
      title,
      description,
      images: [imageUrl],
    },
  };
}
