import React from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DonationSection } from "@/components/DonationSection";
import { WhySupportSection } from "@/components/WhySupportSection";
import { FeatureShowcaseSection } from "@/components/FeatureShowcaseSection";
import { AboutFoundationSection } from "@/components/AboutFoundationSection";
import { ExecutiveCommitteeSection } from "@/components/ExecutiveCommitteeSection";
import { EmotionalQuoteSection } from "@/components/EmotionalQuoteSection";
import { GlobalCommunitySection } from "@/components/GlobalCommunitySection";
import { TrustTransparencySection } from "@/components/TrustTransparencySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <AmbientBackground />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <DonationSection />
        <WhySupportSection />
        <FeatureShowcaseSection />
        <AboutFoundationSection />
        <ExecutiveCommitteeSection />
        <EmotionalQuoteSection />
        <GlobalCommunitySection />
        <TrustTransparencySection />
      </main>
      <Footer />
    </div>
  );
}
