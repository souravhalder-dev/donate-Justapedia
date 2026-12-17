/**
 * Central configuration for Justapedia's donation links, social profiles,
 * legal/DMCA references, and QR code.
 *
 * To update the PayPal donation URL or swap in a custom QR code image:
 * 1. Update `paypalUrl` or `paypalGivingFundUrl` below.
 * 2. Optionally place a QR code image in `public/qr-code.png` and set
 *    `customQrImagePath: "/qr-code.png"`. When `null`, a crisp, scannable
 *    QR code is automatically generated directly from `paypalUrl`.
 */
export const DONATION_CONFIG = {
  paypalUrl: "https://www.paypal.com/donate/?hosted_button_id=R6HG2RDQK75WE",
  /**
   * Optional PayPal Business email or Merchant Payer ID.
   * PayPal ignores dynamic `amount` parameters on `hosted_button_id` links for security.
   * Set `paypalBusinessId` (e.g. "donations@justapedia.foundation" or your Merchant ID)
   * to submit a standard PayPal `_donations` form that pre-fills the exact selected amount.
   */
  paypalBusinessId: null as string | null,
  paypalGivingFundUrl: "https://www.paypal.com/US/fundraiser/charity/4710086",
  customQrImagePath: null as string | null,
  logoPath: "/justapedia-logo.png",
  organizationName: "The Justapedia Foundation",
  platformName: "Justapedia",
  taxStatus: "Section 501(c)(3) Nonprofit Educational Organization",
  address: {
    line1: "Justapedia Foundation",
    line2: "500 Rhoades Ln.",
    cityStateZip: "Springtown, TX 76082",
  },
  mainSiteUrl: "https://justapedia.org/",
  policiesUrl: "https://justapedia.org/wiki/Justapedia:Policies_and_guidelines",
  featureShowcaseUrl: "https://justapedia.org/wiki/Main_Page#FS",
  termsUrl: "https://justapedia.org/wiki/Justapedia:Terms_of_Use",
  dmcaFoundationUrl: "https://www.justapedia.foundation/dmca-policy",
  dmcaWikiUrl:
    "https://justapedia.org/wiki/Justapedia:Digital_Millennium_Copyright_Act_(DMCA)_Policy",
  dmcaNoticesUrl: "https://justapedia.org/wiki/Category:DMCA_Notices",
  lumenUrl: "https://lumendatabase.org/",
  youtubeWatchUrl:
    "https://www.youtube.com/watch?v=_HPHutIbTmA&list=PLUj1WvmVjKYN6CvK9zkOmk1oIvbW_a2BZ",
  youtubeEmbedUrl:
    "https://www.youtube.com/embed/_HPHutIbTmA?list=PLUj1WvmVjKYN6CvK9zkOmk1oIvbW_a2BZ",
  socials: {
    facebook: "https://www.facebook.com/JustapediaFoundation",
    x: "https://x.com/JustapediaF",
    linkedin: "https://www.linkedin.com/company/justapedia",
    github: "https://github.com/Justapedia",
    youtube:
      "https://www.youtube.com/watch?v=_HPHutIbTmA&list=PLUj1WvmVjKYN6CvK9zkOmk1oIvbW_a2BZ",
  },
} as const;
