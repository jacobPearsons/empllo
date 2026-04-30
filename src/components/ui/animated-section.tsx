"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  background?: "default" | "gradient" | "spotlight" | "none";
}

export function AnimatedSection({ 
  children, 
  className = "", 
  background = "default" 
}: AnimatedSectionProps) {
  const backgrounds = {
    default: "bg-black",
    gradient: "bg-gradient-to-b from-zinc-900 via-black to-black",
    spotlight: "bg-black relative overflow-hidden",
    none: "",
  };

  return (
    <section className={`${backgrounds[background]} ${className}`}>
      {background === "spotlight" && (
        <>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}

export function FadeIn({ 
  children, 
  delay = 0,
  direction = "up"
}: { 
  children: ReactNode; 
  delay?: number; 
  direction?: "up" | "down" | "left" | "right";
}) {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}