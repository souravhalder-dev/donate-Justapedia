"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Heart,
  HeartHandshake,
  Layers,
  Menu,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { JustapediaLogo } from "./JustapediaLogo";

const NAV_ITEMS = [
  { id: "donate", href: "#donate", label: "Give Now", icon: HeartHandshake },
  { id: "why-support", href: "#why-support", label: "Impact", icon: TrendingUp },
  { id: "showcase", href: "#showcase", label: "Showcase", icon: Layers },
  { id: "about", href: "#about", label: "About", icon: BookOpen },
  { id: "committee", href: "#committee", label: "Leadership", icon: Users },
  { id: "transparency", href: "#transparency", label: "Transparency", icon: ShieldCheck },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${targetId}`);
      }
    }, 120);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#060a17]/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/25"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, "hero")}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
        >
          <JustapediaLogo showSubtext />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1.5 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`group inline-flex items-center gap-2 rounded-full px-3 py-1.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? "bg-sky-500/15 text-white border border-sky-400/30"
                    : "text-slate-300 border border-transparent hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                    isActive
                      ? "border-amber-400/50 bg-amber-400/20 text-amber-300"
                      : "border-sky-400/25 bg-sky-500/15 text-sky-300 group-hover:border-amber-400/50 group-hover:bg-amber-400/20 group-hover:text-amber-300"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right Actions: Donate CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#donate"
            onClick={(e) => scrollToSection(e, "donate")}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.03] hover:shadow-sky-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" aria-hidden="true" />
            <span>Donate</span>
            <span className="hidden sm:inline">Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 lg:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#060a17]/98 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1.5 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-sky-400/40 bg-sky-500/15 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                        isActive
                          ? "border-amber-400/50 bg-amber-400/20 text-amber-300"
                          : "border-sky-400/25 bg-sky-500/15 text-sky-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
