"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Rocket, Server, Wrench } from "lucide-react";

const PILLARS = [
  {
    title: "Server & Infrastructure",
    description:
      "Help cover hosting, server maintenance, and infrastructure expenses.",
    icon: Server,
    accent: "from-sky-100 to-blue-100 border-sky-200 text-sky-700",
    glow: "hover:shadow-sky-200/70",
  },
  {
    title: "Platform Maintenance",
    description:
      "Support MediaWiki upgrades, security, and technical improvements.",
    icon: Wrench,
    accent: "from-indigo-100 to-violet-100 border-indigo-200 text-indigo-700",
    glow: "hover:shadow-indigo-200/70",
  },
  {
    title: "Knowledge Accessibility",
    description:
      "Help keep knowledge accessible to readers around the world.",
    icon: Globe,
    accent: "from-emerald-100 to-teal-100 border-emerald-200 text-emerald-700",
    glow: "hover:shadow-emerald-200/70",
  },
  {
    title: "Future Development",
    description:
      "Support new features, tools, and improvements for the platform.",
    icon: Rocket,
    accent: "from-amber-100 to-orange-100 border-amber-200 text-amber-700",
    glow: "hover:shadow-amber-200/70",
  },
];

export function WhySupportSection() {
  return (
    <section
      id="why-support"
      className="relative z-10 py-20 sm:py-28 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
            Why Your Support Matters
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Sustaining Independent, Free Knowledge
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Every donation directly strengthens the technical foundation and
            global reach of Justapedia—keeping objective encyclopedic
            knowledge open and ad-free.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-lg shadow-slate-200/50 backdrop-blur-xl transition-all duration-300 hover:border-sky-300 hover:shadow-xl ${pillar.glow}`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${pillar.accent} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
