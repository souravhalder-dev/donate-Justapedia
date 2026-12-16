import React from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DonationSection } from "@/components/DonationSection";
import { WhySupportSection } from "@/components/WhySupportSection";
import { FeatureShowcaseSection } from "@/components/FeatureShowcaseSection";
import { AboutFoundationSection } from "@/components/AboutFoundationSection";
import { EmotionalQuoteSection } from "@/components/EmotionalQuoteSection";
import { GlobalCommunitySection } from "@/components/GlobalCommunitySection";
import { TrustTransparencySection } from "@/components/TrustTransparencySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <Navbar />
      <main>
        <HeroSection />
        <DonationSection />
        <WhySupportSection />
        <FeatureShowcaseSection />
        <AboutFoundationSection />
        <EmotionalQuoteSection />
        <GlobalCommunitySection />
        <TrustTransparencySection />
      </main>
      <Footer />
    </div>
  );
}
