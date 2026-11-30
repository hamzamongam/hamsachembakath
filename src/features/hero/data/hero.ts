import type { HeroData } from "../types/hero.types";

export const heroData: HeroData = {
  badge: "Available within 30 Days · Open to Remote & Relocation",
  headline: {
    prefix: "Senior",
    highlight: "Frontend & Full-Stack",
    suffix: "Engineer",
  },
  subheadline:
    "7+ years architecting scalable SaaS platforms, high-traffic marketplaces, and type-safe web applications with React, Next.js, TanStack Start, and TypeScript.",
  actions: [
    {
      label: "View Featured Work",
      href: "#projects",
      primary: true,
    },
    {
      label: "Download Resume",
      href: "/hamsa-chembakath-11-2026.pdf",
      primary: false,
    },
  ],
  profileImage: "/profile.webp",
  techStack: {
    title: "Powering modern experiences with",
    items: [
      { name: "React", iconName: "React" },
      { name: "Next.js", iconName: "NextJS" },
      { name: "TypeScript", iconName: "TypeScript" },
      { name: "Tailwind CSS", iconName: "Tailwind" },
      { name: "Vite", iconName: "Vite" },
      { name: "TanStack", iconName: "TanStack" },
    ],
  },
};
