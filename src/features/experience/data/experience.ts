import type { ExperienceData } from "../types/experience.types";

export const experienceData: ExperienceData = {
  title: "Work Experience",
  subtitle: "Career Path",
  description:
    "A timeline of my professional journey and the organizations I've contributed to.",
  items: [
    {
      company: "Maple Tech Space",
      location: "Infopark Thrissur, Koratty, Kerala",
      role: "Senior React / Next.js Developer",
      period: "2021 – Present (≤30-Day Notice)",
      description: "",
      points: [
        "Performance Engineering: Spearheaded optimization of thecanadianhome.com, a property marketplace handling thousands of listings. Reduced page load time by 40% using Next.js ISR, caching, and streaming strategies, boosting Core Web Vitals and organic SEO.",
        "Feature Architecture: Designed a map-based property search engine with virtualized lists, URL-synced global filter state for shareable SEO routes, and an integrated real-time chat system for buyer-agent communication.",
        "Enterprise Tooling & Design System: Built a reusable design system adopted across 3 applications and architected the frontend for custom CRM workflows (including AgentRoof for 500+ agents). Awarded Pinnacle Performer for delivery excellence.",
      ],
    },
    {
      company: "Independent SaaS & Product Engineering (Skoohub, Zangler, CPL)",
      location: "Remote / Kerala",
      role: "Full-Stack Developer & Architect",
      period: "2024 – Present",
      description: "",
      points: [
        "Zangler (zangler.in): Built a full-stack e-commerce platform for fishing tackle with TanStack Start, oRPC, Prisma, and PostgreSQL—featuring product variants, Razorpay & COD checkout, shipping workflows, and role-based admin inventory management.",
        "Skoohub (skoohub.com): Architected a multi-tenant School Management SaaS from the ground up using TanStack Start, oRPC, BetterAuth RBAC, and Prisma ORM with PostgreSQL.",
        "End-to-End Ownership: Managed Figma UI/UX design, type-safe API contracts, tournament/live-score platforms (cpl.hamsadev.com), and production deployments.",
      ],
    },
    {
      company: "Capo International Trading Co.",
      location: "Malappuram, Kerala",
      role: "React/Next.js Developer",
      period: "2020 – 2021",
      description: "",
      points: [
        "E-commerce Delivery: Developed cocoshoppy.com, an end-to-end grocery e-commerce platform. Managed the complete integration of product catalogs and secure Payment Gateways.",
        "Real-time Systems: Integrated Socket.io for live order alerts and real-time dashboard updates, reducing order processing time. Admin Infrastructure: Built a comprehensive Admin Dashboard for inventory control and order tracking.",
        "Mobile Outreach: Developed a companion mobile application using Flutter (WebView) to expand market reach to mobile users.",
      ],
    },
    {
      company: "Riosis Pvt Ltd",
      location: "Angadipuram, Malappuram, Kerala (near Manjeri)",
      role: "Front-End Developer",
      period: "2019 – 2020",
      description: "",
      points: [
        "Dashboard Engineering: Led the frontend development of an Enterprise Banking CRM Dashboard using Vue.js and Nuxt.js.",
        "UI Design Excellence: Balanced roles as a UI Designer and Developer to deliver pixel-perfect PSD-to-HTML conversions and high-fidelity user interfaces.",
      ],
    },
    {
      company: "Multiple Companies",
      location: "Kerala / Various Locations",
      role: "Early Career (2013 – 2019)",
      period: "2013 – 2019",
      description: "",
      points: [
        "HTML Developer: at Deantz Pvt Ltd - Technopark, Thiruvananthapuram, Kerala",
        "Graphic Designer: at MK Group of companies, Vengara, Malappuram, Kerala",
        "Graphic Designer: at Berhama Studio - Ras Al Khaimah - UAE",
      ],
    },
  ],
};
