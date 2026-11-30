"use client";

import {
  Check,
  Copy,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { contactData } from "../data/contact";

const EMAIL = "hamsa.mongam@gmail.com";

export function Contact() {
  const { title, subtitle, description, links } = contactData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Mail":
        return <Mail className="mr-2 h-4 w-4" />;
      case "Linkedin":
        return <Linkedin className="mr-2 h-4 w-4" />;
      case "Phone":
        return <Phone className="mr-2 h-4 w-4" />;
      case "Whatsapp":
        return <MessageCircle className="mr-2 h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-neutral-950/20 border-t border-white/5 relative overflow-hidden"
    >
      {/* Centered Glowing Sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <Badge
            variant="outline"
            className="mb-4 text-primary border-primary/20 bg-primary/5"
          >
            {subtitle}
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-white">
            {title}
          </h2>
          <p className="text-lg text-neutral-400 mb-8">{description}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {links.map((link) => {
              const isExternal = link.href.startsWith("http");
              const isPrimary = link.iconName === "Mail";
              return (
                <Button
                  key={link.label}
                  size="lg"
                  variant={isPrimary ? "default" : "outline"}
                  className={
                    isPrimary
                      ? "bg-white text-black hover:bg-neutral-200"
                      : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }
                  asChild
                >
                  <a
                    href={link.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {getIcon(link.iconName)}
                    {link.label}
                  </a>
                </Button>
              );
            })}
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={handleCopyEmail}
              className="border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Email
                </>
              )}
            </Button>
          </div>
          <p className="mt-4 text-xs font-mono text-neutral-500">{EMAIL}</p>
        </div>
      </Container>
    </section>
  );
}
