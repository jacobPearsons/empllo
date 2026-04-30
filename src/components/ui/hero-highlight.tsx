"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroHighlightProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroHighlight({ children, className }: HeroHighlightProps) {
  return (
    <span
      className={className}
    >
      {children}
    </span>
  );
}

interface HighlightProps {
  children: React.ReactNode;
  className?: string;
}

export function Highlight({ children, className }: HighlightProps) {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className={`relative inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_100%] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </motion.span>
  );
}