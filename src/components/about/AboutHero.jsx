import React from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "@/components/octavian/AnimatedBackground";

const LOGO_URL = "https://media.base44.com/images/public/6a37470530860e01c5ea19ee/1f3d2a49c_generated_image.png";

export default function AboutHero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-20">
      <AnimatedBackground showBeams particleCount={24} />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-surface-0 to-transparent pointer-events-none z-10" />

      <div className="relative z-20 text-center px-6 max-w-3xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-red/20 blur-3xl animate-glow-pulse" />
            <img
              src={LOGO_URL}
              alt="Octavian"
              className="relative w-24 h-24 rounded-3xl object-cover glow-red"
            />
          </div>
        </motion.div>

        {/* Wordmark */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-display text-5xl md:text-7xl font-bold tracking-[0.15em] text-white mb-4"
        >
          OCTAVIAN
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-sm md:text-base font-mono text-red/80 tracking-[0.3em] uppercase mb-10"
        >
          Build. Measure. Become Elite.
        </motion.p>

        {/* Mission statement */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-white/40 text-lg md:text-xl leading-relaxed max-w-xl mx-auto"
        >
          The performance platform for developers who refuse to be average. Learn Python.
          Build real AI. Earn a rank that means something.
        </motion.p>
      </div>
    </section>
  );
}