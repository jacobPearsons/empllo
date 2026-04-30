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
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-full transition-colors cursor-pointer">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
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
              className="block py-2 text-zinc-300 hover:text-white cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <hr className="my-3 border-white/10" />
          <button className="block w-full py-2 text-zinc-300 hover:text-white text-left cursor-pointer">
            Sign In
          </button>
          <button className="block w-full mt-2 px-4 py-2 bg-blue-600 text-white rounded-full cursor-pointer">
            Get Started
          </button>
        </div>
      )}
    </motion.div>
  );
}