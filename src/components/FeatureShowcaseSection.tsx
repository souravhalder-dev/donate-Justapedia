"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Layers,
  Pause,
  Play,
  PlayCircle,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";

const SHOWCASE_SLIDES = [
  {
    id: "feature-showcase",
    badge: "Main Page Project",
    title: "The Feature Showcase",
    subtitle: "Side-by-Side Objectivity in Action",
    description:
      "Featured directly on Justapedia's Main Page, The Feature Showcase presents side-by-side comparisons demonstrating how balanced sourcing and neutral, factual writing eliminate editorial spin and propaganda.",
    highlights: [
      "Strong command of clear, grammatical American English",
      "Proportional representation of major viewpoints",
      "Strict compliance with JP:NPOV and JP:BLP",
    ],
    ctaLabel: "View Feature Showcase",
    ctaHref: DONATION_CONFIG.featureShowcaseUrl,
    icon: Layers,
    gradient: "from-sky-500/20 via-blue-600/10 to-transparent",
  },
  {
    id: "npov",
    badge: "JP:NPOV",
    title: "Neutral Point of View",
    subtitle: "Full Fact Patterns Without Spin",
    description:
      "Justapedia does not editorialize or tell readers what to think. Articles document factual history objectively—explaining not just what happened, but why it mattered historically, culturally, or doctrinally.",
    highlights: [
      "Zero editorial judgment or partisan framing",
      "Context explained with depth and clarity",
      "Empowers readers to draw their own conclusions",
    ],
    ctaLabel: "Read Our Guidelines",
    ctaHref: DONATION_CONFIG.policiesUrl,
    icon: Scale,
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
  },
  {
    id: "verifiability",
    badge: "JP:V & JP:NOR",
    title: "Balanced, Cross-Spectrum Sourcing",
    subtitle: "Every Claim Backed by Evidence",
    description:
      "Balance comes from sources. Volunteer editors (Justapedists) cite credible outlets from across the spectrum to build a fuller, verifiable picture free from original research or undue weight.",
    highlights: [
      "Multiple citations from diverse reliable outlets",
      "No original research (JP:NOR)",
      "Transparent revision history under CC-BY-SA",
    ],
    ctaLabel: "Explore Justapedia",
    ctaHref: DONATION_CONFIG.mainSiteUrl,
    icon: BookOpenCheck,
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    id: "blp",
    badge: "JP:BLP",
    title: "Biographies of Living Persons",
    subtitle: "Highest Standards of Care & Privacy",
    description:
      "All biographical and living-person content adheres strictly to Justapedia:Biographies of living persons (JP:BLP), prioritizing verifiability, sensitivity, privacy, and conservative handling of contentious claims.",
    highlights: [
      "Strict verifiability for living-person articles",
      "Respect for privacy and human dignity",
      "Collegial community review by Justapedists",
    ],
    ctaLabel: "Support Editorial Integrity",
    ctaHref: "#donate",
    icon: ShieldCheck,
    gradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
  },
];

const AUTO_SLIDE_MS = 5000;

export function FeatureShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = SHOWCASE_SLIDES[activeIndex];
  const Icon = current.icon;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1
      );
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () =>
    setActiveIndex((prev) =>
      prev === 0 ? SHOWCASE_SLIDES.length - 1 : prev - 1
    );
  const nextSlide = () =>
    setActiveIndex((prev) =>
      prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1
    );

  return (
    <section
      id="showcase"
      className="relative z-10 py-20 sm:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              <Compass className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Animated Feature Showcase</span>
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What Makes Justapedia Different
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Explore our editorial pillars and watch our official video
              introduction before making your contribution.
            </p>
          </div>

          {/* Slider Controls + Auto-Play Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-sky-500/15 cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-4 w-4 text-sky-300" />
              ) : (
                <Pause className="h-4 w-4 text-amber-300" />
              )}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous feature slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-sky-500/15 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="px-2 font-mono text-xs text-slate-400">
              {activeIndex + 1} / {SHOWCASE_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next feature slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-sky-500/15 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Interactive Split Grid: Auto-Advancing Feature Slider + Official YouTube Video */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-xl overflow-hidden relative"
          >
            {/* Subtle top auto-slide progress bar */}
            {!isPaused && (
              <motion.div
                key={`progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
                style={{ transformOrigin: "left" }}
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 via-blue-500 to-amber-400"
                aria-hidden="true"
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.38, ease: "easeOut" }}
                className="relative z-10 flex flex-1 flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
                      {current.badge}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-amber-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-sky-300">
                    {current.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {current.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {current.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2">
                    {SHOWCASE_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex
                            ? "w-7 bg-sky-400"
                            : "w-2 bg-slate-600 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>

                  <a
                    href={current.ctaHref}
                    target={current.ctaHref.startsWith("http") ? "_blank" : undefined}
                    rel={
                      current.ctaHref.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200"
                  >
                    <span>{current.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${current.gradient} opacity-60`}
              aria-hidden="true"
            />
          </div>

          {/* Official YouTube Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/60 p-5 sm:p-6 backdrop-blur-xl"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Watch Justapedia</span>
                </span>
                <a
                  href={DONATION_CONFIG.youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                >
                  <span>YouTube Playlist</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video shadow-lg">
                <iframe
                  src={DONATION_CONFIG.youtubeEmbedUrl}
                  title="Justapedia Foundation Official Video Playlist"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-base font-bold text-white">
                See Our Mission in Motion
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Browse{" "}
                <a
                  href={DONATION_CONFIG.mainSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
                >
                  justapedia.org
                </a>
                , watch our videos, and consider setting up a small monthly
                donation to help keep this worthy project free to the world.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
