"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  FileText,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";

export function TrustTransparencySection() {
  const [dmcaOpen, setDmcaOpen] = useState(false);

  return (
    <section
      id="transparency"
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
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Trust, Transparency &amp; Governance</span>
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Why You Can Support Justapedia With Confidence
          </h2>
          <p className="mt-4 text-base text-slate-600">
            The Justapedia Foundation operates transparently as a registered
            U.S. nonprofit educational organization—with clear governance,
            open-source accountability, and statutory DMCA safe-harbor
            protections.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
            <Landmark className="h-6 w-6 text-sky-600" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              501(c)(3) Accountability
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Contributions support infrastructure, MediaWiki upgrades, and
              volunteer tools—never commercial shareholders or paid advertising.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
            <Scale className="h-6 w-6 text-amber-600" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Open Legal &amp; Policy Standards
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              All policies, including our{" "}
              <a
                href={DONATION_CONFIG.termsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 underline decoration-sky-400 underline-offset-4 hover:text-sky-900"
              >
                Terms of Use
              </a>{" "}
              and{" "}
              <a
                href={DONATION_CONFIG.dmcaFoundationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 underline decoration-sky-400 underline-offset-4 hover:text-sky-900"
              >
                DMCA Policy
              </a>
              , are published openly for community and public review.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
            <MapPin className="h-6 w-6 text-emerald-600" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Registered Foundation Office
            </h3>
            <address className="mt-2 not-italic text-sm leading-relaxed text-slate-600">
              {DONATION_CONFIG.address.line1}
              <br />
              {DONATION_CONFIG.address.line2}
              <br />
              {DONATION_CONFIG.address.cityStateZip}
            </address>
          </div>
        </div>

        {/* Interactive DMCA Safe Harbor Policy Accordion */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50 overflow-hidden">
          <button
            type="button"
            onClick={() => setDmcaOpen((prev) => !prev)}
            aria-expanded={dmcaOpen}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Digital Millennium Copyright Act (DMCA) Policy &amp; Safe Harbor (17 U.S.C. &sect; 512)
                </h3>
                <p className="text-xs text-slate-500">
                  How The Justapedia Foundation protects free knowledge, handles
                  takedowns &amp; counter-notices, and publishes redacted notices
                  for transparency.
                </p>
              </div>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                dmcaOpen ? "rotate-180 text-sky-600" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {dmcaOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden border-t border-slate-200 bg-slate-50/70"
              >
                <div className="grid gap-6 p-6 text-sm leading-relaxed text-slate-600 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-900">
                      Safe Harbor &amp; Fair Use Evaluation
                    </h4>
                    <p>
                      The DMCA (17 U.S.C. &sect; 512) provides a safe harbor for
                      online service providers like Justapedia. To uphold free
                      speech and access to knowledge, The Justapedia Foundation
                      critically evaluates takedown requests and may push back
                      against invalid requests (such as content covered by fair
                      use).
                    </p>
                    <h4 className="pt-2 font-bold text-slate-900">
                      For Copyright Owners
                    </h4>
                    <p>
                      We encourage informal resolution first through our{" "}
                      <a
                        href={DONATION_CONFIG.dmcaWikiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-700 underline underline-offset-4 hover:text-sky-900"
                      >
                        Justapedia volunteer community
                      </a>{" "}
                      with the exact URL and evidence of ownership. Formal
                      statutory notices under 17 U.S.C. &sect; 512(c)(3)(A) may
                      be sent to Justapedia&apos;s designated DMCA agent at{" "}
                      <span className="text-slate-900 font-medium">
                        500 Rhoades Ln., Springtown, TX 76126
                      </span>
                      .
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-900">
                      Transparency, Counter-Notices &amp; Repeat Infringers
                    </h4>
                    <p>
                      Redacted takedown notices and counter-notices are posted
                      in{" "}
                      <a
                        href={DONATION_CONFIG.dmcaNoticesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-700 underline underline-offset-4 hover:text-sky-900"
                      >
                        Category:DMCA Notices
                      </a>{" "}
                      and shared with{" "}
                      <a
                        href={DONATION_CONFIG.lumenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-700 underline underline-offset-4 hover:text-sky-900"
                      >
                        Lumen
                      </a>{" "}
                      to promote transparency. Uploaders may file a statutory
                      counter-notice under 17 U.S.C. &sect; 512(g)(3); if no
                      lawsuit is filed within 10 business days, content may be
                      restored within 10&ndash;14 business days. Per 17 U.S.C.
                      &sect; 512(i)(1)(A), repeat infringers may have accounts
                      terminated in appropriate circumstances.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-4">
                      <a
                        href={DONATION_CONFIG.dmcaFoundationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900"
                      >
                        <span>Full Foundation DMCA Policy</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href={DONATION_CONFIG.termsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900"
                      >
                        <span>Terms of Use</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
