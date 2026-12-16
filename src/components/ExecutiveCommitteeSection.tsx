"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Crown,
  Database,
  FileSignature,
  Landmark,
  type LucideIcon,
  Users,
} from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";

interface CommitteeMember {
  name: string;
  role: string;
  focus: string;
  icon: LucideIcon;
  badgeColor: string;
  iconBg: string;
  spotlight: string;
}

const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    name: "Betty Wills",
    role: "Founder, CEO / President",
    focus:
      "Founded The Justapedia Foundation in October 2022 and leads its global mission to keep objective, fact-based encyclopedic knowledge free in perpetuity.",
    icon: Crown,
    badgeColor: "border-amber-200 bg-amber-50 text-amber-800",
    iconBg: "from-amber-500 to-orange-600 shadow-amber-500/25",
    spotlight: "rgba(245, 158, 11, 0.12)",
  },
  {
    name: "Sean Fussell",
    role: "Vice-President / Treasurer",
    focus:
      "Oversees financial stewardship, nonprofit accountability, and sustainable resource allocation for server infrastructure and platform operations.",
    icon: Landmark,
    badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800",
    iconBg: "from-emerald-500 to-teal-600 shadow-emerald-500/25",
    spotlight: "rgba(16, 185, 129, 0.12)",
  },
  {
    name: "Josh Blanchard",
    role: "Chief Technology Officer",
    focus:
      "Directs technical architecture, MediaWiki reliability, security upgrades, and platform engineering for global readers and Justapedists.",
    icon: Cpu,
    badgeColor: "border-sky-200 bg-sky-50 text-sky-800",
    iconBg: "from-sky-500 to-blue-600 shadow-sky-500/25",
    spotlight: "rgba(14, 165, 233, 0.12)",
  },
  {
    name: "Shahadat Hossain",
    role: "Community Trustee, Chief Information Officer",
    focus:
      "Guides information systems, data integrity, knowledge infrastructure, and scalable digital operations while representing community trust across Justapedia services.",
    icon: Database,
    badgeColor: "border-cyan-200 bg-cyan-50 text-cyan-800",
    iconBg: "from-cyan-500 to-indigo-600 shadow-cyan-500/25",
    spotlight: "rgba(6, 182, 212, 0.12)",
  },
  {
    name: "Ryan Ashe",
    role: "Secretary",
    focus:
      "Maintains Foundation governance records, board proceedings, and statutory compliance supporting transparent nonprofit operations.",
    icon: FileSignature,
    badgeColor: "border-indigo-200 bg-indigo-50 text-indigo-800",
    iconBg: "from-indigo-500 to-violet-600 shadow-indigo-500/25",
    spotlight: "rgba(99, 102, 241, 0.12)",
  },
  {
    name: "Laraine Abbey-Katzev",
    role: "Member at Large",
    focus:
      "Represents community perspectives on the Executive Committee, fostering collegiality, inclusivity, and volunteer engagement.",
    icon: Users,
    badgeColor: "border-rose-200 bg-rose-50 text-rose-800",
    iconBg: "from-rose-500 to-pink-600 shadow-rose-500/25",
    spotlight: "rgba(244, 63, 94, 0.12)",
  },
];

function CommitteeCard({
  member,
  index,
}: {
  member: CommitteeMember;
  index: number;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const RoleIcon = member.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -8, scale: 1.015 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-lg shadow-slate-200/60 transition-all duration-300 hover:border-sky-300 hover:shadow-2xl hover:shadow-sky-200/50"
    >
      {/* Interactive Mouse-Following Radial Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, ${member.spotlight}, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* Top Gradient Accent Bar */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${member.iconBg} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Header Row: Official Emblem + Highlighted Role Icon */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src={DONATION_CONFIG.logoPath}
              alt={`${member.name} — Justapedia Foundation`}
              className="h-full w-full object-contain"
            />
          </div>

          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${member.iconBg} text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
          >
            <RoleIcon className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        {/* Role Pill */}
        <div className="mt-5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${member.badgeColor}`}
          >
            <RoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{member.role}</span>
          </span>
        </div>

        {/* Name & Stewardship Summary */}
        <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-sky-800">
          {member.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {member.focus}
        </p>
      </div>
    </motion.article>
  );
}

export function ExecutiveCommitteeSection() {
  return (
    <section
      id="committee"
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
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Foundation Leadership</span>
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Executive Committee
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Meet the dedicated officers stewarding The Justapedia Foundation
            and its open-source encyclopedia.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITTEE_MEMBERS.map((member, index) => (
            <CommitteeCard
              key={member.name}
              member={member}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
