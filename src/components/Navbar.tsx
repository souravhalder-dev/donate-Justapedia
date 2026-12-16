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
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm"
          : "bg-white/75 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, "hero")}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg"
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
                className={`group inline-flex items-center gap-2 rounded-full px-3 py-1.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? "bg-sky-50 text-sky-900 border border-sky-200 shadow-sm"
                    : "text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                    isActive
                      ? "border-sky-300 bg-sky-500 text-white"
                      : "border-sky-200 bg-sky-50 text-sky-600 group-hover:border-amber-300 group-hover:bg-amber-50 group-hover:text-amber-600"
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
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-sky-600 to-blue-700 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition-all hover:scale-[1.03] hover:shadow-sky-600/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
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
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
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
                        ? "border-sky-300 bg-sky-50 text-sky-900"
                        : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                        isActive
                          ? "border-sky-400 bg-sky-600 text-white"
                          : "border-sky-200 bg-sky-100/70 text-sky-700"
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
