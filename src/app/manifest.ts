import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Hamsa.dev",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#05060b",
    theme_color: "#06b6d4",
    icons: [
      {
        src: "/hamsa-favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/hamsa-favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
