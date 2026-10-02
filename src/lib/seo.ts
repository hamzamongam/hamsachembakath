import type { Metadata } from "next";

export const SITE_URL = "https://www.hamsadev.com";
export const SITE_NAME = "Hamsa Chembakath Portfolio";
export const SITE_DESCRIPTION =
  "React, Next.js and TanStack Start developer in Malappuram, Kerala. 7+ years building SaaS products, e-commerce platforms and fast, accessible web apps.";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/profile.png",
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
      title,
      description,
      images: [imageUrl],
    },
  };
}
