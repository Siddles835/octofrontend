import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/octavian/Navbar";
import Footer from "@/components/octavian/Footer";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";
import AboutHero from "@/components/about/AboutHero";
import Symbolism from "@/components/about/Symbolism";
import BrandMeaning from "@/components/about/BrandMeaning";
import CorePillars from "@/components/about/CorePillars";
import AboutUseCases from "@/components/about/AboutUseCases";
import AboutValues from "@/components/about/AboutValues";
import AboutTimeline from "@/components/about/AboutTimeline";

function Divider() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-surface-0 text-foreground">
      <Navbar />

      <AboutHero />
      <Divider />
      <Symbolism />
      <Divider />
      <BrandMeaning />
      <Divider />
      <CorePillars />
      <Divider />
      <AboutUseCases />
      <Divider />
      <AboutValues />
      <Divider />
      <AboutTimeline />

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <AnimatedBackground showBeams particleCount={20} />

        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-red/80 tracking-widest uppercase mb-6">
              Your legacy starts now
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Become<br />
              <span className="text-gradient-red">elite.</span>
            </h2>
            <p className="text-white/40 text-lg mb-10 max-w-md mx-auto">
              Join the developers who chose to be measured. Build. Rank up. Show the world.
            </p>
            <Link
              to="/register"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-red hover:bg-red/90 text-white font-semibold text-base rounded-xl transition-all duration-200 glow-red"
            >
              Join Octavian
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}