import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/features/about";
import { Architecture } from "@/features/architecture";
import { Awards } from "@/features/awards";
import { Contact } from "@/features/contact";
import { Education } from "@/features/education";
import { Experience } from "@/features/experience";
import { Hero } from "@/features/hero"; // Updated import
import { Projects } from "@/features/projects";
import { Skills } from "@/features/skills";
import { pageMetadata, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/"),
  // The homepage already contains the site name; avoid applying the layout suffix.
  title: { absolute: SITE_TITLE },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Awards />
        <Architecture />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
