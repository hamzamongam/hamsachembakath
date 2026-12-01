import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { TerminalOverlay } from "@/features/developer-mode";
import {
  PERSON_ID,
  PERSON_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  TWITTER_HANDLE,
  WEBSITE_ID,
} from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Hamsa Chembakath",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Hamsa Chembakath",
    "Senior Frontend Engineer",
    "Senior React Developer",
    "Next.js Architect",
    "Full-Stack TypeScript Engineer",
    "TanStack Start",
    "TanStack Query",
    "oRPC",
    "Prisma ORM",
    "BetterAuth",
    "SaaS Development",
    "Technical SEO",
    "Core Web Vitals",
    "Skoohub",
    "Zangler",
    "Remote React Developer",
    "Next.js Developer Kerala",
    "React Developer Kochi",
    "Software Engineer India",
  ],
  authors: [{ name: "Hamsa Chembakath", url: SITE_URL }],
  creator: "Hamsa Chembakath",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
    creator: TWITTER_HANDLE,
  },
  icons: {
    icon: "/hamsa-favicon.svg",
    apple: "/hamsa-favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-black text-white selection:bg-primary/30 min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Inject JSON-LD Schema metadata
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON_NAME,
              url: SITE_URL,
              image: `${SITE_URL}/profile.png`,
              jobTitle: "Senior Frontend & Full-Stack Engineer",
              sameAs: [
                "https://www.linkedin.com/in/hamzamongam/",
                "https://github.com/hamsachembakath",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Malappuram",
                addressRegion: "Kerala",
                addressCountry: "IN",
              },
              areaServed: [
                { "@type": "Place", name: "Remote / Global" },
                { "@type": "AdministrativeArea", name: "Kerala" },
                { "@type": "City", name: "Kochi" },
                { "@type": "City", name: "Bengaluru" },
              ],
              knowsAbout: [
                "React",
                "Next.js",
                "TypeScript",
                "Frontend Architecture",
                "Full-Stack Development",
                "SaaS",
                "Technical SEO",
                "Core Web Vitals",
                "TanStack Start",
                "oRPC",
                "Prisma",
                "PostgreSQL",
              ],
              // schema.org Role pattern: roleName lives on an OrganizationRole
              // that wraps the Organization, not on the Organization itself.
              worksFor: [
                ["Maple Tech Space", "Senior React / Next.js Developer"],
                ["Skoohub", "Founder & Lead Architect"],
                ["Zangler", "Full-Stack Developer"],
              ].map(([name, roleName]) => ({
                "@type": "OrganizationRole",
                roleName,
                worksFor: { "@type": "Organization", name },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Inject JSON-LD Schema metadata
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              name: SITE_NAME,
              url: SITE_URL,
              // Reference the Person entity above instead of redefining it.
              author: { "@id": PERSON_ID },
            }),
          }}
        />
        {/* overflow-x-clip: decorative glow blobs extend past the viewport edge;
            clip them so phones don't get a wider-than-screen layout.
            (clip, unlike hidden, doesn't create a scroll container.) */}
        <div className="flex flex-col min-h-screen overflow-x-clip">
          {children}
          <ScrollToTop />
          <TerminalOverlay />
        </div>
      </body>
    </html>
  );
}
