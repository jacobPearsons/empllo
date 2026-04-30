# Phase 1: Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the foundation for the employment agency website - install Aceternity UI components, configure design system, and create base layout + navigation.

**Architecture:** Build out the core UI framework with premium animations and glassmorphic components. Use Aceternity UI for advanced animations and shadcn for base primitives.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS 4, Aceternity UI, shadcn/ui, Framer Motion, Lucide React

---

## Pre-requisites

✅ Already completed:
- Next.js project with TypeScript + Tailwind initialized
- shadcn-ui initialized with button, card components
- @splinetool/runtime, @splinetool/react-spline, framer-motion installed
- splite.tsx, spotlight.tsx, card.tsx, demo.tsx created in /components/ui

---

## Task 1: Install Required Aceternity UI Components

**Files to create:**
- `src/components/ui/background-beams.tsx`
- `src/components/ui/hero-highlight.tsx`
- `src/components/ui/3d-card.tsx`
- `src/components/ui/floating-navbar.tsx`

- [ ] **Step 1: Create background-beams.tsx**

```tsx
"use client";

import React, { useMemo } from "react";

interface BackgroundBeamsProps {
  className?: string;
}

export function BackgroundBeams({ className }: BackgroundBeamsProps) {
  const paths = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      d: `M-${(i + 1) * 200} 0 L-${(i + 1) * 200 + 800} 1200`,
      duration: 20 + i * 5,
      delay: i * 3,
    }));
  }, []);

  return (
    <svg
      className={className}
      viewBox="0 0 2048 1152"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
          <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((path) => (
        <path
          key={path.id}
          d={path.d}
          stroke="url(#beam-gradient)"
          strokeWidth="2"
          opacity="0.4"
          style={{
            animation: `beam-move ${path.duration}s linear ${path.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes beam-move {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateX(100%); opacity: 0; }
        }
      `}</style>
    </svg>
  );
}
```

- [ ] **Step 2: Create hero-highlight.tsx**

```tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface HeroHighlightProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroHighlight({ children, className }: HeroHighlightProps) {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className={`relative inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_100%] bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: "linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899)",
      }}
    >
      {children}
    </motion.span>
  );
}

interface HighlightProps {
  children: React.ReactNode;
  className?: string;
}

export function Highlight({ children, className }: HighlightProps) {
  return (
    <span
      className={`relative inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_100%] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 3: Create 3d-card.tsx**

```tsx
"use client";

import { useRef, useState, useCallback } from "react";
import { motion, MotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export function CardContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("perspective-1000", className)}>
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: y * 10, y: -x * 10 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotation.x,
        rotateY: rotation.y,
        transformStyle: "preserve-3d",
      }}
      className={cn("transition-all duration-200", className)}
    >
      {children}
    </motion.div>
  );
}

export function CardItem({
  children,
  className,
  translateZ = 0,
}: {
  children: React.ReactNode;
  className?: string;
  translateZ?: number;
}) {
  return (
    <motion.div
      style={{ transform: `translateZ(${translateZ}px)` }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Create floating-navbar.tsx**

```tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Find Jobs", href: "/jobs" },
  { name: "For Employers", href: "/employers" },
  { name: "About", href: "/about" },
];

export function FloatingNavbar({ className }: { className?: string }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const y = useTransform(scrollY, [0, 100], [-100, 0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      style={{ opacity, y }}
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between px-6 py-3 rounded-full backdrop-blur-xl border transition-all duration-300",
          isScrolled
            ? "bg-black/80 border-white/10 shadow-lg shadow-purple-500/10"
            : "bg-black/40 border-white/5"
        )}
      >
        <a href="/" className="text-xl font-bold text-white">
          <span className="text-blue-500">Em</span>pllo
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-zinc-300 hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm text-zinc-300 hover:text-white transition-colors">
            Sign In
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-full transition-colors">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 p-4 bg-black/90 backdrop-blur-xl rounded-2xl border border-white/10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block py-2 text-zinc-300 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <hr className="my-3 border-white/10" />
          <button className="block w-full py-2 text-zinc-300 hover:text-white text-left">
            Sign In
          </button>
          <button className="block w-full mt-2 px-4 py-2 bg-blue-600 text-white rounded-full">
            Get Started
          </button>
        </div>
      )}
    </motion.div>
  );
}
```

- [ ] **Step 5: Commit changes**

```bash
git add src/components/ui/
git commit -m "feat: add aceternity UI components (background-beams, hero-highlight, 3d-card, floating-navbar)"
```

---

## Task 2: Configure Design System

**Files to modify:**
- `src/app/globals.css`

- [ ] **Step 1: Add custom CSS variables and animations**

Add the following to `src/app/globals.css` after the existing theme:

```css
@layer base {
  :root {
    /* Surface colors */
    --surface: #171717;
    --surface-elevated: #262626;
    
    /* Accent colors */
    --accent-primary: #3b82f6;
    --accent-secondary: #8b5cf6;
    --accent-tertiary: #ec4899;
    
    /* Text colors */
    --text-primary: #fafafa;
    --text-secondary: #a3a3a3;
    --text-muted: #737373;
  }
}

@layer utilities {
  .text-gradient {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .bg-gradient-accent {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899);
  }
  
  .border-gradient {
    border-image: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899) 1;
  }
  
  .glass {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .glow-blue {
    box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
  }
  
  .glow-purple {
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.3);
  }
}

/* Loader */
.loader {
  width: 48px;
  height: 48px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-bottom-color: #3b82f6;
  border-radius: 50%;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

- [ ] **Step 2: Commit changes**

```bash
git add src/app/globals.css
git commit -m "feat: configure design system with CSS variables and utilities"
```

---

## Task 3: Create Base Layout

**Files to modify:**
- `src/app/layout.tsx`

- [ ] **Step 1: Update layout.tsx with proper metadata and fonts**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FloatingNavbar } from "@/components/ui/floating-navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Empllo | Find Your Dream Job or Hire Top Talent",
    template: "%s | Empllo",
  },
  description:
    "Leading employment agency connecting candidates with top employers. Search jobs, post openings, and advance your career.",
  keywords: [
    "jobs",
    "employment",
    "hiring",
    "career",
    "recruitment",
    "job search",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Empllo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <FloatingNavbar />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Commit changes**

```bash
git add src/app/layout.tsx
git commit -m "feat: update base layout with metadata and floating navbar"
```

---

## Task 4: Create Hero Section

**Files to create:**
- `src/components/sections/hero.tsx`

- [ ] **Step 1: Create hero.tsx section component**

```tsx
"use client";

import { BackgroundBeams } from "@/components/ui/background-beams";
import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight";
import { motion } from "framer-motion";
import { Search, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <BackgroundBeams className="absolute inset-0 opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <HeroHighlight>
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Find Your <Highlight>Dream Career</Highlight>
            <br />
            Or <Highlight>Top Talent</Highlight>
          </motion.h1>
        </HeroHighlight>

        <motion.p
          className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Connecting exceptional talent with world-class opportunities.
          Your next career move or perfect hire starts here.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full"
          >
            <Search className="w-5 h-5 mr-2" />
            Find Jobs
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full"
          >
            <Building2 className="w-5 h-5 mr-2" />
            Hire Talent
          </Button>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="mt-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex items-center">
            <Search className="w-5 h-5 text-zinc-500 ml-4" />
            <input
              type="text"
              placeholder="Job title, keywords, or company..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-500 px-4 py-3"
            />
            <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl">
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit changes**

```bash
git add src/components/sections/hero.tsx
git commit -m "feat: create hero section with background-beams and search"
```

---

## Task 5: Create Footer Component

**Files to create:**
- `src/components/sections/footer.tsx`

- [ ] **Step 1: Create footer.tsx section component**

```tsx
import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Press", href: "/press" },
  ],
  resources: [
    { name: "Find Jobs", href: "/jobs" },
    { name: "Post a Job", href: "/employers" },
    { name: "Resume Tips", href: "/resources/resumes" },
    { name: "Interview Prep", href: "/resources/interviews" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Mail, href: "mailto:hello@empllo.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <Link href="/" className="text-2xl font-bold text-white">
              <span className="text-blue-500">Em</span>pllo
            </Link>
            <p className="mt-4 text-zinc-400 max-w-xs">
              Connecting exceptional talent with world-class opportunities.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-zinc-500 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Empllo. All rights reserved.
          </p>
          <p className="text-zinc-500 text-sm">Made with ♥ for job seekers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Commit changes**

```bash
git add src/components/sections/footer.tsx
git commit -m "feat: create footer component with links and social icons"
```

---

## Task 6: Update Home Page with Hero and Footer

**Files to modify:**
- `src/app/page.tsx`

- [ ] **Step 1: Update page.tsx to use Hero and Footer**

```tsx
import { HeroSection } from "@/components/sections/hero";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 2: Commit changes**

```bash
git add src/app/page.tsx
git commit -m "feat: update home page with hero section and footer"
```

---

## Task 7: Build and Verify

- [ ] **Step 1: Run build to verify no errors**

```bash
cd /home/n0ccx/Documents/projects/my-projects/ideas/employment-agency && bun run build
```

Expected: Build completes successfully with no errors.

- [ ] **Step 2: Verify implementation with git status**

```bash
git status
```

- [ ] **Step 3: Final commit for Phase 1**

```bash
git add .
git commit -m "feat(phase-1): complete foundation setup - aceternity components, design system, layout"
```

---

## Summary

Phase 1 creates the foundational infrastructure:
- ✅ Aceternity UI components (background-beams, hero-highlight, 3d-card, floating-navbar)
- ✅ Design system with CSS variables and utilities
- ✅ Base layout with metadata and floating navbar
- ✅ Hero section with search and dual CTAs
- ✅ Footer with navigation and social links

**Next step:** Proceed to Phase 2 - Core Pages (Hero, Job listings, Job detail, Categories, Footer refinement)