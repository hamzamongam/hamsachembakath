import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BlogPost } from "@/features/blog/components/BlogPost";
import { blogPosts } from "@/features/blog/data/posts";
import type { BlogPost as BlogPostData } from "@/features/blog/data/types";
import { PERSON_ID, PERSON_NAME, pageMetadata, SITE_URL } from "@/lib/seo";

// Use the post's own cover if set, otherwise the generated per-post OG image
// (src/app/blog/[slug]/opengraph-image.tsx).
function postImagePath(post: BlogPostData): string {
  return post.coverImage ?? `/blog/${post.slug}/opengraph-image`;
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const metadata = pageMetadata(
    post.title,
    post.excerpt,
    `/blog/${post.slug}`,
    postImagePath(post),
  );
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.date,
      // article:author must be a profile URL, not a display name.
      authors: [SITE_URL],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: new URL(postImagePath(post), SITE_URL).href,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    // Point at the site-wide Person entity defined in the root layout.
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
  };

  // Home › Blog › Post trail for breadcrumb rich results.
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Inject JSON-LD Schema metadata
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Inject JSON-LD Schema metadata
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Navbar />
      <main className="flex-1 pt-12">
        <BlogPost post={post} />
      </main>
      <Footer />
    </div>
  );
}
