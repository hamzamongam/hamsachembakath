import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BlogList } from "@/features/blog/components/BlogList";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Blog & Insights",
  "Articles by Hamsa Chembakath on React, Next.js, TanStack Start, application architecture and web performance.",
  "/blog",
);

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white via-white to-white/50 mb-6">
              Blog &amp; Insights
            </h1>
            <p className="text-lg text-neutral-400 max-w-2xl">
              Thoughts on web development, modern tech stacks, and scalable
              architecture.
            </p>
          </div>
          <BlogList />
        </div>
      </main>
      <Footer />
    </div>
  );
}
