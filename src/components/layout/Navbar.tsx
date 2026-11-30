"use client";

import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../ui/button";
import { Container } from "./Container";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-xl supports-backdrop-filter:bg-black/60">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white group"
        >
          <svg
            className="h-6 w-6 transition-transform duration-500 group-hover:rotate-12"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <title>Hamsa.dev Logo</title>
            <defs>
              <linearGradient
                id="logoGlowGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="#030712"
              stroke="url(#logoGlowGrad)"
              strokeWidth="2"
            />
            <path
              d="M11 12l-3 4 3 4"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 12l3 4-3 4"
              stroke="#8b5cf6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13 11v10M19 11v10M13 16h6"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            Hamsa<span className="text-neutral-500">.dev</span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex gap-6 text-sm font-medium text-neutral-400"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="/hamsa-chembakath-11-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="text-neutral-400 hover:text-white hover:bg-white/10"
            >
              <Link
                href="https://github.com/hamsachembakath"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="text-neutral-400 hover:text-white hover:bg-white/10"
            >
              <Link
                href="https://www.linkedin.com/in/hamsa-c-671569190/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="text-neutral-400 hover:text-white hover:bg-white/10"
            >
              <a href="mailto:hamsa.mongam@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="md:hidden border-white/15 bg-white/5 text-white hover:bg-white/10"
          >
            <a
              href="/hamsa-chembakath-11-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </Button>
          <Button
            asChild
            className="hidden md:inline-flex bg-white text-black hover:bg-neutral-200"
          >
            <Link href="/#contact">Contact Me</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-neutral-300 hover:text-white hover:bg-white/10"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-xl">
          <Container className="py-4 flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-2 border-t border-white/10">
              <Button
                asChild
                className="flex-1 bg-white text-black hover:bg-neutral-200"
              >
                <Link href="/#contact" onClick={() => setMobileMenuOpen(false)}>
                  Contact Me
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-neutral-300 hover:text-white hover:bg-white/10"
              >
                <Link
                  href="https://github.com/hamsachembakath"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-neutral-300 hover:text-white hover:bg-white/10"
              >
                <Link
                  href="https://www.linkedin.com/in/hamsa-c-671569190/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
