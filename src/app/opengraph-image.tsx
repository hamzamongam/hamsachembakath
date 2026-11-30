import { ImageResponse } from "next/og";

export const alt = "Hamsa Chembakath | Senior Frontend & Full-Stack Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
            color: "#ffffff",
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
          Available &le;30 Days &middot; Remote &amp; Relocation
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "64px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1.5px",
            color: "#ffffff",
          }}
        >
          Hamsa Chembakath
        </div>
        <div
          style={{
            fontSize: "34px",
            fontWeight: 700,
            color: "#22d3ee",
          }}
        >
          Senior Frontend &amp; Full-Stack Engineer
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "#a1a1aa",
            maxWidth: "920px",
            lineHeight: 1.4,
          }}
        >
          7+ years architecting scalable SaaS platforms, high-traffic
          marketplaces, and type-safe web apps.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "14px",
          flexWrap: "wrap",
        }}
      >
        {[
          "React 19",
          "Next.js",
          "TanStack Start",
          "TypeScript",
          "oRPC",
          "Prisma",
          "PostgreSQL",
        ].map((tech) => (
          <div
            key={tech}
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
            {tech}
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
    },
  );
}
