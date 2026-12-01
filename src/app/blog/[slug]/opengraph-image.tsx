import { ImageResponse } from "next/og";
import { blogPosts } from "@/features/blog/data/posts";

// Per-post social preview card, styled to match the site-wide OG image.
export const alt = "Blog post by Hamsa Chembakath";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Pre-render one image per post at build time; any other slug is a 404
// rather than an on-demand render.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Longest title that fits the card; anything longer is cut with an ellipsis.
const MAX_TITLE_CHARS = 120;

// Step the font size down as titles get longer so they stay within ~3 lines.
function titleFontSize(length: number): string {
  if (length > 90) return "44px";
  if (length > 70) return "52px";
  return "62px";
}

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  // Safety net in case dynamicParams is bypassed: never render a card for an unknown slug.
  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  const title =
    post.title.length > MAX_TITLE_CHARS
      ? `${post.title.slice(0, MAX_TITLE_CHARS - 1).trimEnd()}…`
      : post.title;
  const tags = post.tags.slice(0, 4);
  const meta = `${post.date} · ${post.readTime}`;

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#05060b",
        backgroundImage:
          "radial-gradient(circle at 85% 15%, rgba(6, 182, 212, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(139, 92, 246, 0.18), transparent 45%)",
        padding: "64px",
        color: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      {/* Header: brand + section label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "26px",
            fontWeight: 700,
          }}
        >
          <span style={{ color: "#22d3ee" }}>&lt;/&gt;</span>
          <span>Hamsa.dev</span>
        </div>
        <div
          style={{
            display: "flex",
            padding: "10px 20px",
            borderRadius: "9999px",
            border: "1px solid rgba(34, 211, 238, 0.35)",
            backgroundColor: "rgba(6, 182, 212, 0.12)",
            color: "#67e8f9",
            fontSize: "20px",
            fontWeight: 600,
          }}
        >
          Blog
        </div>
      </div>

      {/* Post title, shrunk for long titles so it stays within the card */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            fontSize: titleFontSize(title.length),
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-1.5px",
            maxWidth: "1060px",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: "24px", color: "#a1a1aa" }}>
          {`Hamsa Chembakath · ${meta}`}
        </div>
      </div>

      {/* Footer: post tags */}
      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
        {tags.map((tag) => (
          <div
            key={tag}
            style={{
              padding: "10px 18px",
              borderRadius: "10px",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#e4e4e7",
              fontSize: "20px",
              fontWeight: 500,
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
