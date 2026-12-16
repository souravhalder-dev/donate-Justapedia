import React from "react";
import { ExternalLink, Heart } from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";
import { JustapediaLogo } from "./JustapediaLogo";

const SOCIAL_LINKS = [
  { label: "Facebook", href: DONATION_CONFIG.socials.facebook },
  { label: "X (Twitter)", href: DONATION_CONFIG.socials.x },
  { label: "LinkedIn", href: DONATION_CONFIG.socials.linkedin },
  { label: "GitHub", href: DONATION_CONFIG.socials.github },
  { label: "YouTube", href: DONATION_CONFIG.socials.youtube },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040711]/95 py-14 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Final Compelling CTA Banner inside Footer */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-sky-400/20 bg-gradient-to-r from-sky-500/10 via-blue-600/10 to-amber-500/10 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Ready to Keep Knowledge Free to the World?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Set up a small monthly gift or make a tax-deductible, fee-free
              contribution through PayPal Giving Fund.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={DONATION_CONFIG.paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.03]"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Donate via PayPal</span>
            </a>
            <a
              href={DONATION_CONFIG.paypalGivingFundUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-5 py-3 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-400/20"
            >
              <span>PayPal Giving Fund (No Fee)</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <JustapediaLogo showSubtext />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Operated by The Justapedia Foundation, a Section 501(c)(3)
              nonprofit educational organization dedicated to providing an
              open-source, fact-based, objective encyclopedia free to the world
              in perpetuity.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {DONATION_CONFIG.address.line1} &bull;{" "}
              {DONATION_CONFIG.address.line2}{" "}
              {DONATION_CONFIG.address.cityStateZip}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Platform &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={DONATION_CONFIG.mainSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-sky-300"
                >
                  <span>Visit Justapedia</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={DONATION_CONFIG.policiesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-300"
                >
                  Policies &amp; Guidelines
                </a>
              </li>
              <li>
                <a
                  href={DONATION_CONFIG.dmcaFoundationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-300"
                >
                  DMCA Policy
                </a>
              </li>
              <li>
                <a
                  href={DONATION_CONFIG.termsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-300"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Connect With Us
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:bg-sky-500/15 hover:text-white"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} The Justapedia Foundation. All rights reserved.
          </p>
          <p className="text-slate-400">
            Developed by{" "}
            <span className="font-semibold text-slate-200">Sourav</span>{" "}
            &bull;{" "}
            <a
              href="mailto:skhsouravhalder@gmail.com"
              className="text-sky-400 hover:text-sky-300 underline decoration-sky-400/40 underline-offset-4"
            >
              skhsouravhalder@gmail.com
            </a>
          </p>
          <p className="font-medium text-slate-400">
            Built with passion for free knowledge.
          </p>
        </div>
      </div>
    </footer>
  );
}
