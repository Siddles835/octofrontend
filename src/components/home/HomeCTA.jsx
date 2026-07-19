import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(255,49,49,0.10) 0%, transparent 65%)" }}
      />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-red/15 border border-red/20 mb-8 mx-auto glow-red-sm">
            <Zap className="w-6 h-6 text-red" />
          </div>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.0]">
            Your rank<br />
            <span className="text-gradient-red">awaits.</span>
          </h2>

          <p className="text-white/35 text-lg mb-10 max-w-md mx-auto leading-relaxed">
            Start free. Build real AI projects, earn a rank that means something, and show the world what you can do.
          </p>

          <Link
            to="/register"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-red hover:bg-red/90 text-white font-semibold text-base rounded-xl transition-all duration-200 glow-red"
          >
            Begin Your Journey
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <p className="mt-4 text-xs text-white/20 font-mono">No credit card required</p>
        </motion.div>
      </div>
    </section>
  );
}