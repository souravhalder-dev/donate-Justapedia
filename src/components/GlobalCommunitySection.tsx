"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BookOpen, Globe2, Heart, ShieldCheck, Users } from "lucide-react";

const COMMUNITY_PILLARS = [
  {
    title: "Open to Every Reader",
    text: "Free, ad-free access to objective encyclopedic articles across continents—no paywalls, ever.",
    icon: BookOpen,
  },
  {
    title: "Volunteer Justapedists",
    text: "Written, sourced, and reviewed by a collegial community of editors upholding JP:NPOV and JP:BLP.",
    icon: Users,
  },
  {
    title: "501(c)(3) Stewardship",
    text: "Headquartered in North Texas and sustained by supporters who believe factual history belongs to everyone.",
    icon: ShieldCheck,
  },
];

function RotatingGlobeCanvas() {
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
    let angle = 0;

    // Generate Fibonacci sphere points for an even, crisp dotted globe
    const NUM_POINTS = 420;
    const points: { lat: number; lon: number; isGold: boolean }[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NUM_POINTS; i++) {
      const y = 1 - (i / (NUM_POINTS - 1)) * 2;
      const lat = Math.asin(y);
      const lon = goldenAngle * i;
      points.push({ lat, lon, isGold: i % 11 === 0 });
    }

    // Great-circle arc pairs (lat/lon endpoints)
    const arcs = [
      { lat1: 0.55, lon1: -1.7, lat2: 0.85, lon2: 0.2 },
      { lat1: 0.85, lon1: 0.2, lat2: 0.35, lon2: 1.35 },
      { lat1: 0.55, lon1: -1.7, lat2: -0.4, lon2: -1.0 },
      { lat1: 0.35, lon1: 1.35, lat2: -0.45, lon2: 2.35 },
    ];

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      if (size === 0) return;

      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.39;
      const tilt = 0.25;

      // Outer atmospheric ring
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.75,
        cx,
        cy,
        radius * 1.18
      );
      grad.addColorStop(0, "rgba(56, 189, 248, 0.08)");
      grad.addColorStop(0.65, "rgba(37, 99, 235, 0.05)");
      grad.addColorStop(1, "rgba(6, 10, 23, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Subtle globe rim
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Project & draw sphere dots
      const project = (lat: number, lon: number) => {
        const rotatedLon = lon + angle;
        const x0 = Math.cos(lat) * Math.sin(rotatedLon);
        const y0 = Math.sin(lat);
        const z0 = Math.cos(lat) * Math.cos(rotatedLon);

        // Tilt around X-axis
        const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
        const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

        return {
          x: cx + x0 * radius,
          y: cy - y1 * radius,
          z: z1,
        };
      };

      for (const pt of points) {
        const p = project(pt.lat, pt.lon);
        const depth = (p.z + 1) / 2; // 0 (back) -> 1 (front)
        if (p.z < -0.15) continue;

        const dotRadius = pt.isGold ? 1.8 + depth * 1.4 : 1.1 + depth * 1.1;
        const alpha = 0.15 + depth * 0.75;

        ctx.beginPath();
        ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle = pt.isGold
          ? `rgba(251, 191, 36, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`;
        ctx.fill();
      }

      // Draw animated connection arcs on front hemisphere
      for (const arc of arcs) {
        const p1 = project(arc.lat1, arc.lon1);
        const p2 = project(arc.lat2, arc.lon2);
        if (p1.z < 0 || p2.z < 0) continue;

        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2 - 26;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(mx, my, p2.x, p2.y);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Highlighted endpoint hubs
        for (const end of [p1, p2]) {
          ctx.beginPath();
          ctx.arc(end.x, end.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#FBBF24";
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        angle += 0.0045;
        animationId = requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener("resize", render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", render);
    };
  }, []);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        aria-label="Interactive rotating 3D dotted globe representing Justapedia's global community"
      />
    </div>
  );
}

export function GlobalCommunitySection() {
  return (
    <section
      id="community"
      className="relative z-10 py-20 sm:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>Global Community</span>
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Together, We Can Keep Knowledge Growing.
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Volunteer editors, readers, and supporters across continents unite
            around a shared belief: factual, objective knowledge belongs to
            everyone.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mt-12 grid items-center gap-10 rounded-3xl border border-white/10 bg-slate-900/55 p-6 sm:p-10 backdrop-blur-xl lg:grid-cols-12"
        >
          {/* Left: 3D Rotating Dotted Globe */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <RotatingGlobeCanvas />
          </div>

          {/* Right: Clean Global Community Pillars & CTA */}
          <div className="lg:col-span-7 space-y-5">
            {COMMUNITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-sky-400/30 hover:bg-white/[0.05]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Help sustain global access—every contribution counts.
              </p>
              <a
                href="#donate"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.03]"
              >
                <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Support the Mission</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
