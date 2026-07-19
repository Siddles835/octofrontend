import React from "react";
import Navbar from "@/components/octavian/Navbar";
import Footer from "@/components/octavian/Footer";
import ScrollProgress from "@/components/octavian/ScrollProgress";
import HeroSection from "@/components/octavian/HeroSection";
import ProductShowcase from "@/components/home/ProductShowcase";
import HowItWorks from "@/components/home/HowItWorks";
import PrestigePreview from "@/components/home/PrestigePreview";
import LeaderboardPreview from "@/components/home/LeaderboardPreview";
import ProfilePreview from "@/components/home/ProfilePreview";
import SocialProof from "@/components/home/SocialProof";
import HomeCTA from "@/components/home/HomeCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-0 text-foreground overflow-x-hidden">
      <Navbar />
      <ScrollProgress />
      <HeroSection />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <ProductShowcase />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <HowItWorks />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <PrestigePreview />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <LeaderboardPreview />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <ProfilePreview />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <SocialProof />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <HomeCTA />
      <Footer />
    </div>
  );
}