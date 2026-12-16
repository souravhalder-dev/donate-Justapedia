import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Justapedia – Support Our Mission | Donate to Keep Knowledge Free",
  description:
    "Support The Justapedia Foundation, a 501(c)(3) nonprofit educational organization dedicated to maintaining an open-source, fact-based, objective encyclopedia free to the world in perpetuity.",
  keywords: [
    "Justapedia",
    "Justapedia Foundation",
    "Donate to Justapedia",
    "Free Knowledge",
    "Open Source Encyclopedia",
    "501(c)(3) Nonprofit",
    "Objective Encyclopedia",
  ],
  openGraph: {
    title: "Justapedia – Support Our Mission | Keep Knowledge Free",
    description:
      "Every contribution helps The Justapedia Foundation maintain its infrastructure, improve its services, and keep objective knowledge freely available to everyone.",
    type: "website",
    siteName: "Justapedia Foundation",
  },
  twitter: {
    card: "summary_large_image",
    title: "Justapedia – Support Our Mission",
    description:
      "Help us keep objective, fact-based knowledge free for everyone in perpetuity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${newsreader.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#060a17] text-slate-100 selection:bg-sky-400/30">
        {children}
      </body>
    </html>
  );
}
