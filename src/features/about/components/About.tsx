"use client";

import { Container } from "@/components/layout/Container";
import { aboutData } from "../data/about";

export function About() {
  const { title, paragraphs, keywords } = aboutData;

  const highlightText = (text: string) => {
    // Simple logic to bold specific keywords
    let enrichedText: (string | React.ReactNode)[] = [text];

    keywords.forEach((keyword) => {
      enrichedText = enrichedText.flatMap((part) => {
        if (typeof part !== "string") return [part];
        const split = part.split(keyword);
        const result = [];
        for (let i = 0; i < split.length; i++) {
          result.push(split[i]);
          if (i < split.length - 1) {
            result.push(
              <strong key={i + keyword} className="font-medium text-foreground">
                {keyword}
              </strong>,
            );
          }
        }
        return result;
      });
    });
    return enrichedText;
  };

  return (
    <section id="about" className="py-24 bg-muted/30">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              {paragraphs.map((p) => (
                <p key={p}>{highlightText(p)}</p>
              ))}
            </div>
          </div>
          <div className="relative w-full max-w-lg mx-auto">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 blur-2xl opacity-75 pointer-events-none" />
            <div className="relative rounded-2xl border border-white/10 bg-neutral-900/70 backdrop-blur-md p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                    Career Snapshot
                  </p>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Production Impact &amp; Availability
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Notice &le;30 Days
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/5 border border-white/5 p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    7+ Years
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Frontend &amp; Full-Stack Delivery
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/5 p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">
                    40% Faster
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Page Load via Next.js ISR
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/5 p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    500+ Agents
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Served on AgentRoof CRM
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/5 p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">
                    3 Apps
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Unified Reusable Design System
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-black/40 border border-white/5 p-4 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Preferred Roles &amp; Work Mode
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Senior Frontend / Full-Stack Engineer (React, Next.js,
                  TanStack Start, TypeScript) &middot; Open to Remote, Hybrid,
                  or Relocation (Kochi, Bengaluru, UAE, Global).
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
