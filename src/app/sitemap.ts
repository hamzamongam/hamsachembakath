import type { MetadataRoute } from "next";
import { blogPosts } from "@/features/blog/data/posts";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  // Static routes
  const routes = ["", "/blog"].map((route) => ({
    url: `${baseUrl}${route}`,
    // Omit lastModified until a reliable content modification date is recorded.
  }));

  // Dynamic blog routes
  const posts = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [...routes, ...posts];
}
