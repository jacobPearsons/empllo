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