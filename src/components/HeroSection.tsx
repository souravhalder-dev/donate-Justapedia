"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Heart,
  ShieldCheck,
} from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";
import { HeroCanvasBackground } from "./HeroCanvasBackground";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <HeroCanvasBackground />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-800 shadow-sm"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>The Justapedia Foundation • 501(c)(3) Nonprofit</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Help Us Keep{" "}
            <span className="bg-gradient-to-r from-sky-600 via-blue-700 to-amber-600 bg-clip-text text-transparent animate-gradient-shift">
              Knowledge Free
            </span>{" "}
            for Everyone.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
          >
            Justapedia is building an accessible, objective knowledge platform
            for the world. Even a small monthly gift helps us maintain our
            servers, improve our services, and keep factual knowledge freely
            available in perpetuity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.a
              href="#donate"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-sky-600 via-blue-700 to-sky-600 bg-[length:200%_auto] px-8 py-4 text-base font-bold tracking-wide text-white shadow-xl shadow-sky-600/25 transition-all hover:bg-right hover:shadow-sky-600/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Heart className="h-5 w-5 fill-current transition-transform group-hover:scale-110" aria-hidden="true" />
              <span>DONATE NOW</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </motion.a>

            <motion.a
              href="#showcase"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-800 shadow-sm transition-colors hover:border-sky-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>Explore Justapedia</span>
              <ArrowDown className="h-4 w-4 text-sky-600" aria-hidden="true" />
            </motion.a>
          </motion.div>

          {/* Verified Foundation Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0"
          >
            <div className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm">
              <div className="text-sm font-bold text-slate-900">501(c)(3)</div>
              <div className="text-[11px] text-slate-500">Tax-Deductible</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm">
              <div className="text-sm font-bold text-sky-700">0% Fee</div>
              <div className="text-[11px] text-slate-500">PayPal Giving Fund</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm">
              <div className="text-sm font-bold text-amber-700">CC-BY-SA</div>
              <div className="text-[11px] text-slate-500">Open &amp; Ad-Free</div>
            </div>
          </motion.div>
        </div>

        {/* Right Donation-Focused Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl border border-slate-200 bg-white/95 p-6 sm:p-7 shadow-2xl shadow-slate-200/80 backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200">
                  <img
                    src={DONATION_CONFIG.logoPath}
                    alt="Justapedia emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Direct Campaign Portal
                  </p>
                  <p className="text-xs text-slate-500">
                    The Justapedia Foundation
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-sm leading-relaxed text-slate-600">
                Choose your preferred way to support independent, fact-based
                knowledge:
              </p>

              <a
                href={DONATION_CONFIG.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0070ba] to-[#003087] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-transform hover:scale-[1.02]"
              >
                <span>Donate via PayPal</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={DONATION_CONFIG.paypalGivingFundUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-bold text-amber-900 transition-all hover:bg-amber-100 hover:scale-[1.02]"
              >
                <div className="flex flex-col text-left">
                  <span>PayPal Giving Fund</span>
                  <span className="text-[11px] font-normal text-amber-700">
                    Tax-deductible • No transaction fee
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              </a>

              <a
                href="#donate"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <BookOpen className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <span>Use Interactive Donation Slider &amp; QR Code</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
