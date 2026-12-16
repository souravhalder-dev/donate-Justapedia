"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Heart } from "lucide-react";

export function EmotionalQuoteSection() {
  return (
    <section className="relative z-10 overflow-hidden py-24 sm:py-32 border-t border-white/5">
      {/* Subtle animated ambient glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[620px] rounded-full bg-gradient-to-r from-sky-500/20 via-blue-500/15 to-amber-400/20 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl font-medium italic tracking-tight text-white sm:text-5xl sm:leading-tight">
            &ldquo;Knowledge Should Never Have a Price Tag.&rdquo;
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
            Behind every knowledge platform is a community of people who believe
            in sharing information freely. Your support helps Justapedia
            continue this mission.
          </p>

          <div className="mt-8">
            <a
              href="#donate"
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-6 py-3 text-sm font-semibold text-sky-200 transition-all hover:bg-sky-500/25 hover:text-white"
            >
              <Heart className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>Support Free Knowledge</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
