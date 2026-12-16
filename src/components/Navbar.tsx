"use client";

import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { JustapediaLogo } from "./JustapediaLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060a17]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/25"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <a
          href="#hero"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
        >
          <JustapediaLogo showSubtext />
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a
            href="#donate"
            className="transition-colors hover:text-white focus:outline-none focus-visible:text-sky-400"
          >
            Give Now
          </a>
          <a
            href="#why-support"
            className="transition-colors hover:text-white focus:outline-none focus-visible:text-sky-400"
          >
            Impact
          </a>
          <a
            href="#showcase"
            className="transition-colors hover:text-white focus:outline-none focus-visible:text-sky-400"
          >
            Feature Showcase
          </a>
          <a
            href="#about"
            className="transition-colors hover:text-white focus:outline-none focus-visible:text-sky-400"
          >
            About &amp; Standards
          </a>
          <a
            href="#transparency"
            className="transition-colors hover:text-white focus:outline-none focus-visible:text-sky-400"
          >
            Transparency
          </a>
        </div>

        <a
          href="#donate"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.03] hover:shadow-sky-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
          <span>Donate Now</span>
        </a>
      </nav>
    </header>
  );
}
