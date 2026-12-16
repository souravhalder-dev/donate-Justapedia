"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookCheck,
  ExternalLink,
  Scale,
  Shield,
  Users,
} from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";

const STANDARDS = [
  {
    code: "JP:NPOV",
    title: "Neutral Point of View",
    text: "No editorial spin—we present the full fact pattern with historical and cultural context so readers can think for themselves.",
    icon: Scale,
  },
  {
    code: "JP:V & JP:NOR",
    title: "Verifiable & Sourced",
    text: "Every claim is backed by credible citations across perspectives, creating a balanced, fuller picture without bias.",
    icon: BookCheck,
  },
  {
    code: "JP:BLP",
    title: "Biographies of Living Persons",
    text: "Strict adherence to verifiability, sensitivity, privacy, and conservative handling of contentious material.",
    icon: Shield,
  },
  {
    code: "CC-BY-SA",
    title: "Open & Free in Perpetuity",
    text: "Maintained by dedicated volunteer editors (Justapedists) under free Creative Commons licensing.",
    icon: Users,
  },
];

const LEADERSHIP = [
  { name: "Betty Wills", role: "Founder, CEO / President" },
  { name: "Sean Fussell", role: "Vice-President / Treasurer" },
  { name: "Josh Blanchard", role: "Chief Technology Officer" },
  { name: "Ryan Ashe", role: "Secretary" },
  { name: "Laraine Abbey-Katzev", role: "Member at Large" },
];

export function AboutFoundationSection() {
  return (
    <section
      id="about"
      className="relative z-10 py-20 sm:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>About The Foundation</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built on Objectivity, Integrity &amp; Collegiality
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              <strong className="text-white">
                The Justapedia Foundation (JPF)
              </strong>{" "}
              is a Section 501(c)(3) nonprofit educational organization
              originating in North Texas. Founded by Betty Wills in October 2022
              and opened to the public on August 9, 2023, JPF operates{" "}
              <strong className="text-white">Justapedia®</strong>—an independent,
              open-source American English encyclopedia committed to remaining
              free to the world in perpetuity.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Through projects like{" "}
              <a
                href={DONATION_CONFIG.featureShowcaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
              >
                The Feature Showcase
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              , Justapedia demonstrates how balanced sourcing and objective
              editorial standards elevate public understanding.
            </p>

            {/* Executive Committee */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/50 p-5 backdrop-blur-md">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Executive Committee
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {LEADERSHIP.map((leader) => (
                  <li
                    key={leader.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-2 border-b border-white/5 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-semibold text-slate-100">
                      {leader.name}
                    </span>
                    <span className="text-xs text-slate-400">
                      {leader.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Standards Grid */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition-colors hover:border-sky-400/30"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 border border-sky-400/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300 border border-white/10">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
