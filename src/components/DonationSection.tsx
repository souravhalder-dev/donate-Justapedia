"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  ExternalLink,
  Heart,
  HeartHandshake,
  Info,
  Lock,
  QrCode,
  Repeat,
  ShieldCheck,
} from "lucide-react";
import { DONATION_CONFIG } from "@/config/donation";

const PRESET_AMOUNTS = [10, 25, 50, 100, 250];

function getImpactNote(amount: number, isMonthly: boolean): string {
  const cadence = isMonthly ? "each month" : "today";
  if (amount < 20) {
    return `Your \$${amount} gift ${cadence} helps sustain daily server bandwidth and keeps encyclopedic articles fast and ad-free.`;
  }
  if (amount < 50) {
    return `Your \$${amount} gift ${cadence} helps fund MediaWiki security updates, uptime monitoring, and database backups.`;
  }
  if (amount < 150) {
    return `Your \$${amount} gift ${cadence} strengthens platform infrastructure and empowers volunteer Justapedists with better editorial tools.`;
  }
  return `Your \$${amount} gift ${cadence} makes a major impact on long-term hosting resilience, feature development, and global knowledge access.`;
}

export function DonationSection() {
  const [amount, setAmount] = useState<number>(25);
  const [isMonthly, setIsMonthly] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);

  const handleAmountInput = (raw: string) => {
    const parsed = parseInt(raw.replace(/[^0-9]/g, ""), 10);
    if (Number.isNaN(parsed)) {
      setAmount(5);
      return;
    }
    setAmount(Math.max(1, Math.min(10000, parsed)));
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(DONATION_CONFIG.paypalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement("input");
      input.value = DONATION_CONFIG.paypalUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const clampedSlider = Math.max(5, Math.min(500, amount));
  const sliderProgress = ((clampedSlider - 5) / (500 - 5)) * 100;

  return (
    <section
      id="donate"
      className="relative z-10 py-16 sm:py-28 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-800">
            <HeartHandshake className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <span>Support Justapedia</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Every Contribution Makes a Difference.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-lg text-slate-600">
            Plan your gift with the interactive slider, donate fee-free via
            PayPal Giving Fund, or scan the QR code to support Justapedia.
          </p>
        </motion.div>

        {/* Animated Glowing Border Donation Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mt-8 sm:mt-12 rounded-3xl p-[2px] overflow-hidden shadow-2xl shadow-slate-300/60"
        >
          <div
            className="pointer-events-none absolute -inset-[100%] animate-border-spin opacity-85"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, #0284c7 60deg, #2563eb 140deg, transparent 200deg, #f59e0b 270deg, transparent 360deg)",
            }}
            aria-hidden="true"
          />

          <div className="relative grid gap-8 sm:gap-10 rounded-[22px] bg-white p-4 sm:p-8 lg:p-10 lg:grid-cols-12 lg:items-center">
            {/* Left Side: Interactive Donation Slider + PayPal Options */}
            <div className="min-w-0 lg:col-span-7 flex flex-col justify-between">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tax-Deductible 501(c)(3)</span>
                </div>

                {/* Frequency Toggle */}
                <div
                  className="inline-flex w-full sm:w-auto rounded-full border border-slate-200 bg-slate-100 p-1"
                  role="group"
                  aria-label="Donation frequency"
                >
                  <button
                    type="button"
                    onClick={() => setIsMonthly(true)}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isMonthly
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Repeat className="h-3 w-3" aria-hidden="true" />
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMonthly(false)}
                    className={`flex-1 sm:flex-initial rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      !isMonthly
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    One-Time
                  </button>
                </div>
              </div>

              {/* Interactive Amount Display, Custom Input & Slider */}
              <div className="mt-5 sm:mt-6 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Choose Any Amount
                  </span>

                  <div className="flex items-center gap-2">
                    <div className="relative flex items-center rounded-xl border border-sky-300 bg-white px-3 py-1.5 shadow-sm focus-within:ring-2 focus-within:ring-sky-500">
                      <span className="text-lg font-bold text-sky-600">$</span>
                      <label htmlFor="custom-amount-input" className="sr-only">
                        Custom donation amount in USD
                      </label>
                      <input
                        id="custom-amount-input"
                        type="number"
                        min={1}
                        max={10000}
                        value={amount}
                        onChange={(e) => handleAmountInput(e.target.value)}
                        className="w-20 bg-transparent pl-1 text-2xl font-extrabold text-slate-900 focus:outline-none"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {isMonthly ? "/ month" : "USD"}
                    </span>
                  </div>
                </div>

                {/* Preset Pills */}
                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {PRESET_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset)}
                      className={`rounded-xl py-2.5 text-sm font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                        amount === preset
                          ? "bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-md shadow-sky-600/25"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50"
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>

                {/* Fine-grained $1 Step Range Slider */}
                <div className="mt-5">
                  <label htmlFor="donation-slider" className="sr-only">
                    Donation amount slider from $5 to $500
                  </label>
                  <input
                    id="donation-slider"
                    type="range"
                    min={5}
                    max={500}
                    step={1}
                    value={clampedSlider}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    style={{
                      background: `linear-gradient(to right, #0284c7 0%, #2563eb ${sliderProgress}%, #e2e8f0 ${sliderProgress}%, #e2e8f0 100%)`,
                    }}
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] font-medium text-slate-500">
                    <span>$5</span>
                    <span>$100</span>
                    <span>$250</span>
                    <span>$500</span>
                  </div>
                </div>

                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                  <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>{getImpactNote(amount, isMonthly)}</span>
                </p>
              </div>

              {/* Primary PayPal Buttons */}
              <div className="mt-5 sm:mt-6 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  {DONATION_CONFIG.paypalBusinessId ? (
                    <form
                      action="https://www.paypal.com/donate"
                      method="post"
                      target="_blank"
                      className="contents"
                    >
                      <input type="hidden" name="cmd" value="_donations" />
                      <input
                        type="hidden"
                        name="business"
                        value={DONATION_CONFIG.paypalBusinessId}
                      />
                      <input
                        type="hidden"
                        name="item_name"
                        value="Support The Justapedia Foundation"
                      />
                      <input type="hidden" name="currency_code" value="USD" />
                      <input
                        type="hidden"
                        name="amount"
                        value={amount.toFixed(2)}
                      />
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#0070ba] via-[#005ea6] to-[#003087] px-5 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-blue-600/25 transition-all hover:shadow-blue-600/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
                      >
                        <span>Donate ${amount} via PayPal</span>
                        <ExternalLink className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </motion.button>
                    </form>
                  ) : (
                    <motion.a
                      href={DONATION_CONFIG.paypalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#0070ba] via-[#005ea6] to-[#003087] px-5 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-blue-600/25 transition-all hover:shadow-blue-600/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <span>Donate ${amount} via PayPal</span>
                      <ExternalLink className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </motion.a>
                  )}

                  <motion.a
                    href={DONATION_CONFIG.paypalGivingFundUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex w-full flex-col items-center justify-center rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-center transition-all hover:bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-900">
                      PayPal Giving Fund
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-amber-700">
                      Tax-Deductible • &ldquo;No Fee&rdquo; Giving
                    </span>
                  </motion.a>
                </div>

                {/* Clear PayPal Hosted Button Checkout Note */}
                <div className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-900">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" aria-hidden="true" />
                  <span>
                    PayPal&apos;s hosted donation portal opens at{" "}
                    <strong className="text-slate-900">$0</strong> by default—enter{" "}
                    <strong className="text-sky-700">${amount}</strong> and
                    select{" "}
                    <strong className="text-slate-900">
                      {isMonthly ? "Monthly" : "One-Time"}
                    </strong>{" "}
                    on PayPal&apos;s secure screen.
                  </span>
                </div>

                {/* Copy PayPal Link Control */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                  <div className="min-w-0 flex-1 truncate px-2 font-mono text-xs text-slate-600">
                    {DONATION_CONFIG.paypalUrl}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-800 transition-colors hover:bg-sky-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
                    aria-label="Copy PayPal donation URL"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span className="text-emerald-700">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="flex items-start gap-2 text-xs text-slate-500">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    Redirects directly to PayPal. We never collect or store
                    payment details on this site.
                  </span>
                </p>
              </div>
            </div>

            {/* Right Side: Animated QR Code Presentation */}
            <div className="min-w-0 lg:col-span-5 flex flex-col items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative flex w-full max-w-[280px] flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 shadow-lg"
              >
                <span
                  className="absolute top-2.5 left-2.5 h-4 w-4 rounded-tl-md border-t-2 border-l-2 border-sky-500"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-2.5 right-2.5 h-4 w-4 rounded-tr-md border-t-2 border-r-2 border-sky-500"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-2.5 left-2.5 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-amber-500"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-2.5 right-2.5 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-amber-500"
                  aria-hidden="true"
                />

                <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                  {DONATION_CONFIG.customQrImagePath ? (
                    <img
                      src={DONATION_CONFIG.customQrImagePath}
                      alt="PayPal Donation QR Code for Justapedia"
                      className="h-40 w-40 sm:h-48 sm:w-48 object-contain"
                    />
                  ) : (
                    <QRCodeSVG
                      value={DONATION_CONFIG.paypalUrl}
                      size={176}
                      bgColor="#ffffff"
                      fgColor="#0f172a"
                      level="M"
                      includeMargin={false}
                      title="Scan to donate to Justapedia via PayPal"
                    />
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <QrCode className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Scan to Donate with PayPal</span>
                </div>
                <p className="mt-1 text-center text-xs text-slate-500">
                  Point your phone camera or PayPal app here
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
