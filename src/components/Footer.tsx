import React from "react";
import { ExternalLink, Heart } from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";
import { JustapediaLogo } from "./JustapediaLogo";

function SocialIcon({ name }: { name: "facebook" | "x" | "linkedin" | "github" | "youtube" }) {
  switch (name) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
  }
}

const SOCIAL_LINKS: {
  id: "facebook" | "x" | "linkedin" | "github" | "youtube";
  label: string;
  href: string;
  hoverColor: string;
}[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: DONATION_CONFIG.socials.facebook,
    hoverColor: "hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-blue-300",
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: DONATION_CONFIG.socials.x,
    hoverColor: "hover:border-slate-300/50 hover:bg-white/15 hover:text-white",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: DONATION_CONFIG.socials.linkedin,
    hoverColor: "hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-sky-300",
  },
  {
    id: "github",
    label: "GitHub",
    href: DONATION_CONFIG.socials.github,
    hoverColor: "hover:border-slate-400/50 hover:bg-slate-500/20 hover:text-white",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: DONATION_CONFIG.socials.youtube,
    hoverColor: "hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-300",
  },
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
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all ${social.hoverColor}`}
                >
                  <SocialIcon name={social.id} />
                  <span>{social.label}</span>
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
