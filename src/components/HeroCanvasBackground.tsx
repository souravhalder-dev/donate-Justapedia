"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  phase: number;
  isGold: boolean;
}

export function HeroCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let tick = 0;
    const mouse = { x: -9999, y: -9999 };

    const nodes: Node[] = [];
    const NODE_COUNT = 48;
    const MAX_DIST = 155;
    const MOUSE_DIST = 160;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          baseRadius: 1.6 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          isGold: i % 5 === 0,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.018;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;

          const dxMouse = a.x - mouse.x;
          const dyMouse = a.y - mouse.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);
          if (distMouse < 130 && distMouse > 1) {
            a.x += (dxMouse / distMouse) * 0.25;
            a.y += (dyMouse / distMouse) * 0.25;
          }
        }

        // Subtle connecting lines between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.26;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isGold || b.isGold
                ? `rgba(217, 119, 6, ${alpha * 0.85})`
                : `rgba(2, 132, 199, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Gentle cursor connection lines
        if (mouse.x > 0 && mouse.y > 0) {
          const distToMouse = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (distToMouse < MOUSE_DIST) {
            const mAlpha = (1 - distToMouse / MOUSE_DIST) * 0.26;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(a.x, a.y);
            ctx.strokeStyle = a.isGold
              ? `rgba(217, 119, 6, ${mAlpha})`
              : `rgba(37, 99, 235, ${mAlpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Balanced pulsing node + delicate halo
        const pulse = Math.sin(tick + a.phase) * 0.5 + 0.5;
        const r = a.baseRadius + pulse * 0.5;

        ctx.beginPath();
        ctx.arc(a.x, a.y, r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = a.isGold
          ? `rgba(245, 158, 11, ${0.07 + pulse * 0.05})`
          : `rgba(14, 165, 233, ${0.07 + pulse * 0.05})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(a.x, a.y, r, 0, Math.PI * 2);
        ctx.fillStyle = a.isGold
          ? "rgba(217, 119, 6, 0.58)"
          : "rgba(2, 132, 199, 0.58)";
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    initNodes();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Balanced, Softly Breathing Aurora Orbs */}
      <motion.div
        animate={{
          x: [-18, 22, -18],
          y: [-14, 18, -14],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 left-[12%] h-[440px] w-[440px] rounded-full bg-sky-200/40 blur-[115px]"
      />
      <motion.div
        animate={{
          x: [20, -22, 20],
          y: [14, -18, 14],
          scale: [1.06, 0.96, 1.06],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[8%] h-[400px] w-[400px] rounded-full bg-amber-100/50 blur-[115px]"
      />
      <motion.div
        animate={{
          scale: [0.97, 1.07, 0.97],
          opacity: [0.22, 0.36, 0.22],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-[360px] w-[620px] rounded-full bg-blue-100/45 blur-[120px]"
      />

      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
