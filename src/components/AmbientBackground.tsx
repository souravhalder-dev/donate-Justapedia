"use client";

import React from "react";
import { motion } from "framer-motion";

const PARTICLES = [
  { id: 1, x: "8%", y: "18%", size: 4, duration: 9, delay: 0 },
  { id: 2, x: "18%", y: "72%", size: 3, duration: 12, delay: 1.5 },
  { id: 3, x: "28%", y: "34%", size: 5, duration: 11, delay: 0.8 },
  { id: 4, x: "44%", y: "14%", size: 3.5, duration: 10, delay: 2.2 },
  { id: 5, x: "58%", y: "62%", size: 4, duration: 13, delay: 0.4 },
  { id: 6, x: "72%", y: "24%", size: 4.5, duration: 9.5, delay: 1.8 },
  { id: 7, x: "84%", y: "52%", size: 3, duration: 11.5, delay: 0.9 },
  { id: 8, x: "91%", y: "19%", size: 4, duration: 10.5, delay: 2.5 },
  { id: 9, x: "66%", y: "84%", size: 3.5, duration: 12.5, delay: 1.1 },
  { id: 10, x: "35%", y: "88%", size: 4, duration: 10, delay: 2.0 },
];

export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
      aria-hidden="true"
    >
      {/* Soft airy radial gradients */}
      <div className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full bg-sky-200/45 blur-[130px]" />
      <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-blue-100/60 blur-[140px]" />
      <div className="absolute -bottom-40 left-1/3 h-[480px] w-[480px] rounded-full bg-amber-100/50 blur-[140px]" />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(226, 232, 240, 0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.7) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Lightweight floating particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-sky-500/25"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.25, 0.65, 0.25],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
